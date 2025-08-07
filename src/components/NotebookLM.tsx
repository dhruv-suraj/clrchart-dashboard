import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Upload, Plus, Search, Send, FileText, Mic, Video, Brain, BarChart, FileUp } from 'lucide-react';

interface SourceFile {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadedAt: Date;
}

const NotebookLM = () => {
  const [sources, setSources] = useState<SourceFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileUpload = (files: FileList | null) => {
    if (!files) return;
    
    Array.from(files).forEach(file => {
      const newSource: SourceFile = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        type: file.type,
        size: file.size,
        uploadedAt: new Date()
      };
      setSources(prev => [...prev, newSource]);
    });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileUpload(e.dataTransfer.files);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="h-screen bg-gradient-to-br from-[hsl(165,82%,51%)] to-[hsl(158,64%,52%)] flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 bg-panel border-b border-panel-border">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 bg-primary rounded-sm"></div>
          <h1 className="text-lg font-medium text-foreground">Untitled notebook</h1>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="bg-panel-secondary border-panel-border text-foreground hover:bg-panel-tertiary">
            Share
          </Button>
          <Button variant="outline" size="sm" className="bg-panel-secondary border-panel-border text-foreground hover:bg-panel-tertiary">
            Settings
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Sources Panel */}
        <div className="w-80 bg-panel border-r border-panel-border flex flex-col">
          <div className="p-4 border-b border-panel-border">
            <h2 className="text-sm font-medium text-foreground mb-3">Sources</h2>
            <div className="flex gap-2">
              <Button 
                size="sm" 
                className="bg-panel-secondary text-foreground hover:bg-panel-tertiary border border-panel-border"
                onClick={() => document.getElementById('file-upload')?.click()}
              >
                <Plus className="w-4 h-4 mr-1" />
                Add
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                className="bg-panel-secondary border-panel-border text-foreground hover:bg-panel-tertiary"
              >
                <Search className="w-4 h-4 mr-1" />
                Discover
              </Button>
            </div>
          </div>

          <div className="flex-1 p-4">
            {sources.length === 0 ? (
              <div 
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                  isDragging 
                    ? 'border-primary bg-primary/10' 
                    : 'border-panel-border hover:border-panel-border/60'
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <FileUp className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-4">
                  Saved sources will appear here
                </p>
                <p className="text-xs text-muted-foreground mb-4">
                  Click Add source above to add PDFs, websites, text, videos,
                  or audio files. Or import a file directly from Google Drive.
                </p>
                <Button 
                  className="bg-panel-secondary text-foreground hover:bg-panel-tertiary border border-panel-border"
                  onClick={() => document.getElementById('file-upload')?.click()}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload a source
                </Button>
              </div>
            ) : (
              <div className="space-y-2">
                {sources.map((source) => (
                  <Card key={source.id} className="p-3 bg-panel-secondary border-panel-border">
                    <div className="flex items-start gap-3">
                      <FileText className="w-5 h-5 text-primary mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {source.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatFileSize(source.size)} • {source.uploadedAt.toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          <input
            id="file-upload"
            type="file"
            multiple
            className="hidden"
            onChange={(e) => handleFileUpload(e.target.files)}
            accept=".pdf,.txt,.doc,.docx,.ppt,.pptx,.mp3,.wav,.mp4,.mov"
          />
        </div>

        {/* Chat Panel */}
        <div className="flex-1 bg-panel flex flex-col">
          <div className="p-4 border-b border-panel-border">
            <h2 className="text-sm font-medium text-foreground">Chat</h2>
          </div>
          
          <div className="flex-1 p-4">
            {/* Chat content would go here */}
          </div>

          <div className="p-4 border-t border-panel-border">
            <div className="flex gap-2">
              <Input 
                placeholder="Upload a source to get started"
                className="flex-1 bg-panel-secondary border-panel-border text-foreground placeholder:text-muted-foreground"
                disabled={sources.length === 0}
              />
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{sources.length} sources</span>
                <Button 
                  size="sm" 
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                  disabled={sources.length === 0}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Studio Panel */}
        <div className="w-80 bg-panel border-l border-panel-border">
          <div className="p-4 border-b border-panel-border">
            <h2 className="text-sm font-medium text-foreground">Studio</h2>
          </div>
          
          <div className="p-4 space-y-4">
            <Card className="p-4 bg-panel-secondary border-panel-border hover:bg-panel-tertiary transition-colors cursor-pointer">
              <div className="flex items-center gap-3 mb-2">
                <Mic className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-foreground">Audio Overview</span>
              </div>
            </Card>

            <Card className="p-4 bg-panel-secondary border-panel-border hover:bg-panel-tertiary transition-colors cursor-pointer">
              <div className="flex items-center gap-3 mb-2">
                <Video className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-foreground">Video Overview</span>
              </div>
            </Card>

            <Card className="p-4 bg-panel-secondary border-panel-border hover:bg-panel-tertiary transition-colors cursor-pointer">
              <div className="flex items-center gap-3 mb-2">
                <Brain className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-foreground">Mind Map</span>
              </div>
            </Card>

            <Card className="p-4 bg-panel-secondary border-panel-border hover:bg-panel-tertiary transition-colors cursor-pointer">
              <div className="flex items-center gap-3 mb-2">
                <BarChart className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-foreground">Reports</span>
              </div>
            </Card>
          </div>

          <div className="p-4 text-center">
            <p className="text-xs text-muted-foreground mb-4">
              Studio output will be saved here.
            </p>
            <p className="text-xs text-muted-foreground">
              After adding sources, click to add Audio Overview, Study Guide, Mind Map, and more!
            </p>
          </div>

          <div className="absolute bottom-4 right-4">
            <Button className="bg-panel-secondary text-foreground hover:bg-panel-tertiary border border-panel-border rounded-full">
              <Plus className="w-4 h-4 mr-2" />
              Add note
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotebookLM;