import React, { useState } from 'react';
import { Upload, X } from 'lucide-react';

const ImageUploader = ({ onImageSelect, currentImage }) => {
    const [preview, setPreview] = useState(currentImage || null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result;
                setPreview(base64String);
                onImageSelect(base64String);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemove = () => {
        setPreview(null);
        onImageSelect(null);
    };

    return (
        <div className="space-y-4">
            {preview ? (
                <div className="relative">
                    <img
                        src={preview}
                        alt="Preview"
                        className="w-full h-64 object-cover rounded-lg border border-slate-200"
                    />
                    <button
                        type="button"
                        onClick={handleRemove}
                        className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>
            ) : (
                <label className="block">
                    <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                        <Upload size={48} className="mx-auto text-slate-400 mb-4" />
                        <p className="text-slate-600 mb-2">Click to upload image</p>
                        <p className="text-sm text-slate-500">PNG, JPG up to 5MB</p>
                    </div>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                    />
                </label>
            )}
        </div>
    );
};

export default ImageUploader;
