"use client";
import { Editor } from "@monaco-editor/react";
// 1. Import `useRef`
import React, { useState, useEffect, useRef } from "react";

import { getLanguageFromFileName } from "./get-language-from-file-name";

import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import MagicTreeFile from "./MagicTreeFile";

// Define the type for a single file (based on your schema)
type AiFile = {
  path: string;
  contents: string;
};

interface CodeEditorProps {
  object: { files: AiFile[] } | undefined;
  isLoading: boolean;
  error: Error | undefined;
}

export default function CodeEditor({ object, isLoading, error }: CodeEditorProps) {
  // Local state
  const [fileMap, setFileMap] = useState(new Map<string, string>());
  const [activeFile, setActiveFile] = useState<AiFile | undefined>(undefined);

  // 2. Create the "latch"
  // This `useRef` will be `false` until we seed our state, then `true` forever.
  const isSeeded = useRef(false);

  // 3. The Corrected `useEffect`
  // This effect runs *every time* the `object` from the stream updates.
  useEffect(() => {
    // We only run this logic if:
    // 1. The stream has provided `object.files`.
    // 2. There's at least one file.
    // 3. We have NOT seeded our state yet (the latch is false).
    if (object?.files && object.files.length > 0 && !isSeeded.current) {

      console.log("Stream has files. Seeding state NOW.");

      // 4. "Flip the latch"
      // We set this to true immediately so this block *never runs again*.
      // This gives control of the state to the user.
      isSeeded.current = true;

      // 5. Create the map from the streamed files
      const newMap = new Map<string, string>();
      for (const file of object.files) {
        newMap.set(file.path, file.contents);
      }
      setFileMap(newMap);

      // 6. Set the first file as active
      setActiveFile(object.files[0]);
    }
  }, [object]); // Dependency: only the streaming object

  // --- All other functions are now correct ---

  // Called by MagicFileTreeBrowser when a file is clicked
  const handleFileSelect = (path: string) => {
    const contents = fileMap.get(path);
    if (contents !== undefined) {
      setActiveFile({ path, contents });
    }
  };

  // Called by the Editor when the user types
  const handleCodeChange = (newContent: string | undefined) => {
    const content = newContent || "";
    if (activeFile) {
      // Update the master list
      setFileMap(prevMap => new Map(prevMap).set(activeFile.path, content));
      // Update the *current* file (so the editor doesn't lag)
      setActiveFile({ ...activeFile, contents: content });
    }
  };

  // --- RENDER LOGIC ---

  // 1. Show loading *only* if `isLoading` is true AND we haven't seeded yet
  if (isLoading && !isSeeded.current) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-900 text-white">
        Loading files from AI...
      </div>
    );
  }

  // 2. Show error
  if (error) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-900 text-red-400 p-4">
        <p>Error loading stream:</p>
        <pre className="mt-2 text-xs">{error.message}</pre>
      </div>
    );
  }

  // 3. Show this if loading is done but our state is *still* not set
  // This is the "No files were generated" state.
  if (!activeFile) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-900 text-white">
        No files were generated.
      </div>
    );
  }

  // 4. Success! Render the editor.
  return (
    <PanelGroup direction="horizontal" className="h-full w-full bg-gray-900 text-white">
      <Panel defaultSize={20} minSize={15} className="bg-gray-800">
        {/* GOAL 1: Generate file structure */}
        <MagicTreeFile
          fileMap={fileMap}
          activeFile={activeFile.path}
          onFileClick={handleFileSelect}
        />
      </Panel>

      <PanelResizeHandle className="w-1.5 bg-gray-700 hover:bg-blue-600 transition-colors" />

      <Panel minSize={30}>
        {/* GOAL 2: Show file on click */}
        <Editor
          height="100%"
          theme="vs-dark"
          path={activeFile.path}
          defaultValue={activeFile.contents}
          defaultLanguage={getLanguageFromFileName(activeFile.path)}
          onChange={handleCodeChange}
        />
      </Panel>
    </PanelGroup>
  );
}
