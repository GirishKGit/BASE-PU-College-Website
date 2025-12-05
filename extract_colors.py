from PIL import Image
from collections import Counter
import math

def hex_from_rgb(rgb):
    return '#{:02x}{:02x}{:02x}'.format(rgb[0], rgb[1], rgb[2])

def is_beige_or_white(rgb):
    # Beige is around 255, 245, 185. White is 255, 255, 255.
    # Filter out high brightness/low saturation
    if rgb[0] > 200 and rgb[1] > 200 and rgb[2] > 150:
        return True
    return False

def get_colors(image_path):
    img = Image.open(image_path)
    img = img.convert("RGB")
    
    # Resize to speed up
    img_small = img.resize((200, 200))
    pixels = list(img_small.getdata())
    
    # Filter out beige/white
    filtered_pixels = [p for p in pixels if not is_beige_or_white(p)]
    
    # Get most common colors
    common = Counter(filtered_pixels).most_common(20)
    
    print("Most common non-beige colors:")
    for rgb, count in common:
        print(f"{hex_from_rgb(rgb)}: {count}")

if __name__ == "__main__":
    get_colors("public/final_results_banner.png")
