import { useState, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, FileText, Image, Video, Music } from 'lucide-react';

interface FileUploadProps {
  onFileUpload: (files: File[]) => void;
}

export default function FileUpload({ onFileUpload }: FileUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      onFileUpload(files);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      onFileUpload(files);
    }
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-4">
      <Card
        className={`border-2 border-dashed transition-colors cursor-pointer ${
          isDragOver 
            ? 'border-blue-500 bg-blue-50' 
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={openFileDialog}
      >
        <div className="p-8 text-center">
          <Upload className={`w-12 h-12 mx-auto mb-4 ${
            isDragOver ? 'text-blue-500' : 'text-gray-400'
          }`} />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Drag and drop files here
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            or click to browse your files
          </p>
          <Button variant="outline" size="sm">
            Choose Files
          </Button>
          <p className="text-xs text-gray-400 mt-4">
            Supported: PDF, DOC, DOCX, JPG, PNG, MP4, MP3 (Max 100MB each)
          </p>
        </div>
      </Card>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        className="hidden"
        onChange={handleFileSelect}
        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.mp4,.mp3,.wav,.avi,.mov"
      />

      {/* File Type Icons */}
      <div className="flex justify-center space-x-8 py-4">
        <div className="flex flex-col items-center space-y-2">
          <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
            <FileText className="w-5 h-5 text-red-600" />
          </div>
          <span className="text-xs text-gray-500">Documents</span>
        </div>
        <div className="flex flex-col items-center space-y-2">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
            <Image className="w-5 h-5 text-green-600" />
          </div>
          <span className="text-xs text-gray-500">Images</span>
        </div>
        <div className="flex flex-col items-center space-y-2">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Video className="w-5 h-5 text-blue-600" />
          </div>
          <span className="text-xs text-gray-500">Videos</span>
        </div>
        <div className="flex flex-col items-center space-y-2">
          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
            <Music className="w-5 h-5 text-purple-600" />
          </div>
          <span className="text-xs text-gray-500">Audio</span>
        </div>
      </div>
    </div>
  );
}