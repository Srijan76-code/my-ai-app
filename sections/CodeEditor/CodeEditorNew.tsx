"use client";
import { Editor } from '@monaco-editor/react';
import React from 'react';

import { useCurrentFileStore } from '@/store/useCurrentFileStore';

export default function CodeEditorNew() {
    const {currentFile} = useCurrentFileStore();
    console.log("Rendering CodeEditorNew with currentFile:", currentFile);



//   const handleCodeChange = async (content) => {
//     if (!webContainer) return;
 
//     await webContainer.fs.writeFile(activeFile, content);
//   };
    return (
        <div className="h-[75vh] w-full border-l border-gray-700">


            <Editor
                theme="vs-dark"
                path={currentFile?.name}
                // onChange={(value) => handleCodeChange(value || '')}
                defaultValue={currentFile?.contents}
                // defaultLanguage={language}
            />
        </div>
    );
}

