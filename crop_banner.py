from PIL import Image
import numpy as np

def crop_image(input_path, output_path):
    try:
        img = Image.open(input_path)
        img = img.convert("RGB")
        
        # Convert to numpy array
        data = np.array(img)
        
        # The background is likely dark/grey (Snipping Tool). The content is light (beige).
        # We can detect the bounding box of the non-dark area.
        # Let's define a threshold. Snipping tool background is usually around (30, 30, 30) or similar dark grey.
        # The poster is beige #FFFBEB which is (255, 251, 235).
        
        # Create a mask of pixels that are "light enough" to be the poster.
        # Sum of RGB channels > 300 (arbitrary threshold, dark grey is ~90, beige is ~740)
        mask = np.sum(data, axis=2) > 200
        
        # Find the bounding box of the mask
        rows = np.any(mask, axis=1)
        cols = np.any(mask, axis=0)
        
        if not np.any(rows) or not np.any(cols):
            print("Could not detect content to crop.")
            return

        rmin, rmax = np.where(rows)[0][[0, -1]]
        cmin, cmax = np.where(cols)[0][[0, -1]]
        
        # Crop the image
        cropped_img = img.crop((cmin, rmin, cmax + 1, rmax + 1))
        
        # Save
        cropped_img.save(output_path)
        print(f"Successfully cropped image to {output_path}")
        
    except Exception as e:
        print(f"Error cropping image: {e}")

if __name__ == "__main__":
    crop_image("public/results_banner.png", "public/results_banner_cropped.png")
