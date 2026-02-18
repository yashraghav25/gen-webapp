'use client';

import React, { useState } from 'react';
import { DocSection } from '@/lib/docs';
import { MarkdownModal } from '@/app/components/ui/MarkdownModal';
import { BookOpen, FileText } from 'lucide-react';

interface DocsClientProps {
  sections: DocSection[];
}

export default function DocsClient({ sections }: DocsClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSection, setSelectedSection] = useState<DocSection | null>(null);

  const handleSectionClick = (section: DocSection) => {
    setSelectedSection(section);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      
      {/* Sidebar / Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-32">
        <div className="flex flex-col md:flex-row gap-8">
            
           {/* Sidebar Navigation Panel */}
           <div className="w-full md:w-80 shrink-0">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100 sticky top-32">
                 <div className="flex items-center gap-2 mb-6">
                    <BookOpen className="text-blue-600" size={24} />
                    <h2 className="text-xl font-bold text-neutral-900">Documentation</h2>
                 </div>
                 
                 <nav className="space-y-1">
                    {sections.map((section) => (
                        <div key={section.id} className="group">
                             <button
                                onClick={() => handleSectionClick(section)}
                                className="w-full text-left px-3 py-2 text-sm font-medium text-neutral-600 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all flex items-center justify-between group-hover:pl-4"
                            >
                                {section.title}
                            </button>
                            
                            {/* Subsections if any */}
                            {section.subsections && (
                                <div className="ml-4 mt-1 space-y-1 border-l border-neutral-100 pl-2">
                                    {section.subsections.map(sub => (
                                        <button
                                            key={sub.id}
                                            onClick={() => handleSectionClick(sub)}
                                            className="w-full text-left px-3 py-1.5 text-xs font-medium text-neutral-500 hover:text-blue-600 hover:bg-blue-50/50 rounded-md transition-colors block"
                                        >
                                            {sub.title}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                 </nav>
              </div>
           </div>

           {/* Landing / Welcome Area */}
           <div className="flex-1">
              <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-neutral-100 min-h-[600px] flex flex-col justify-center items-center text-center">
                  <div className="w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center mb-8">
                     <FileText className="text-blue-600 w-10 h-10" />
                  </div>
                  <h1 className="text-4xl font-bold text-neutral-900 mb-4">Genuity Documentation</h1>
                  <p className="text-lg text-neutral-600 max-w-lg mb-8">
                      Select a topic from the sidebar to view detailed guides, API references, and integration tutorials.
                  </p>
                  
                  {/* Quick Links */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl">
                     {sections.slice(0, 4).map(section => (
                         <button 
                            key={section.id}
                            onClick={() => handleSectionClick(section)}
                            className="p-4 rounded-xl border border-neutral-200 hover:border-blue-200 hover:bg-blue-50/30 transition-all text-left group"
                         >
                            <h3 className="font-semibold text-neutral-900 group-hover:text-blue-700">{section.title}</h3>
                         </button>
                     ))}
                  </div>
              </div>
           </div>

        </div>
      </div>

      {/* Modal Viewer */}
      <MarkdownModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={selectedSection?.title || 'Documentation'}
        content={selectedSection?.content || ''}
      />
    </div>
  );
}
