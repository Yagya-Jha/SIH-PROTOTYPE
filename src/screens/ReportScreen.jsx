import { useState, useRef } from 'react';
import { Camera, Upload, AlertTriangle, CheckCircle } from 'lucide-react';

export default function ReportScreen() {
  const [photoPreview, setPhotoPreview] = useState(null);
  const [severity, setSeverity] = useState('yellow'); // default
  const [isSubmitted, setIsSubmitted] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPhotoPreview(url);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    
    // Reset after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setPhotoPreview(null);
      setSeverity('yellow');
    }, 3000);
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 overflow-y-auto p-4 md:p-6 pb-20">
      <div className="max-w-md w-full mx-auto space-y-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h2 className="text-xl font-bold text-gray-800 mb-1">Report Bad Road</h2>
          <p className="text-sm text-gray-500 mb-5">Help keep our roads safe by reporting road hazards.</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Photo Section */}
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">Road Condition Photo</label>
              
              <input
                type="file"
                accept="image/*"
                capture="environment"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
              />
              
              {!photoPreview ? (
                <div 
                  onClick={triggerFileInput}
                  className="w-full h-48 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors"
                >
                  <div className="bg-blue-100 text-blue-600 p-3 rounded-full mb-2">
                    <Camera size={28} />
                  </div>
                  <span className="font-medium text-gray-700">Tap to take a photo</span>
                  <span className="text-xs text-gray-500 mt-1">or upload from gallery</span>
                </div>
              ) : (
                <div className="relative w-full h-48 rounded-xl overflow-hidden shadow-inner border border-gray-200 group cursor-pointer" onClick={triggerFileInput}>
                  <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-white font-medium flex items-center gap-2">
                      <Upload size={18} /> Change Photo
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Severity Section */}
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">Severity Level</label>
              <div className="grid grid-cols-1 gap-3">
                <button
                  type="button"
                  onClick={() => setSeverity('green')}
                  className={`flex items-center p-3 rounded-lg border-2 transition-all ${
                    severity === 'green' 
                      ? 'border-green-500 bg-green-50' 
                      : 'border-gray-200 hover:border-green-200'
                  }`}
                >
                  <div className={`w-4 h-4 rounded-full mr-3 ${severity === 'green' ? 'bg-green-500' : 'bg-green-200'}`}></div>
                  <span className={`font-medium ${severity === 'green' ? 'text-green-800' : 'text-gray-600'}`}>Not Serious</span>
                </button>
                
                <button
                  type="button"
                  onClick={() => setSeverity('yellow')}
                  className={`flex items-center p-3 rounded-lg border-2 transition-all ${
                    severity === 'yellow' 
                      ? 'border-yellow-500 bg-yellow-50' 
                      : 'border-gray-200 hover:border-yellow-200'
                  }`}
                >
                  <div className={`w-4 h-4 rounded-full mr-3 ${severity === 'yellow' ? 'bg-yellow-500' : 'bg-yellow-200'}`}></div>
                  <span className={`font-medium ${severity === 'yellow' ? 'text-yellow-800' : 'text-gray-600'}`}>Okaish / Moderate</span>
                </button>
                
                <button
                  type="button"
                  onClick={() => setSeverity('red')}
                  className={`flex items-center p-3 rounded-lg border-2 transition-all ${
                    severity === 'red' 
                      ? 'border-red-500 bg-red-50' 
                      : 'border-gray-200 hover:border-red-200'
                  }`}
                >
                  <div className={`w-4 h-4 rounded-full mr-3 flex items-center justify-center ${severity === 'red' ? 'bg-red-500' : 'bg-red-200'}`}></div>
                  <span className={`font-medium ${severity === 'red' ? 'text-red-800' : 'text-gray-600'}`}>Very Dangerous</span>
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!photoPreview || isSubmitted}
              className={`w-full py-3.5 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${
                isSubmitted 
                  ? 'bg-green-500 text-white' 
                  : photoPreview 
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md' 
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              {isSubmitted ? (
                <>
                  <CheckCircle size={20} />
                  Report Submitted
                </>
              ) : (
                'Submit Report'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
