"use client";

import React, { useMemo, useState } from 'react';

// --- Type Definitions for the File Tree ---
interface FileNode {
  type: 'file';
  path: string;
}
interface FolderNode {
  type: 'folder';
  path: string;
  children: { [name: string]: FileNode | FolderNode };
}
type FileTreeNode = FileNode | FolderNode;
type FileTree = { [name: string]: FileTreeNode };

// --- Utility Function to Build the Tree ---
/**
 * Converts a flat list of paths into a nested file tree structure.
 */
function buildFileTree(paths: string[]): FileTree {
  const tree: FileTree = {};

  for (const path of paths) {
    const parts = path.split('/');
    let currentLevel: FileTree = tree;
    let currentPath = '';

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      currentPath = i === 0 ? part : `${currentPath}/${part}`;

      const isLastPart = i === parts.length - 1;

      if (isLastPart) {
        // It's a file
        if (!currentLevel[part]) {
          currentLevel[part] = { type: 'file', path: path };
        }
      } else {
        // It's a folder
        if (!currentLevel[part]) {
          // Create the folder if it doesn't exist
          currentLevel[part] = {
            type: 'folder',
            path: currentPath,
            children: {},
          };
        }
        // Move down into the folder's children
        // Type assertion is safe here because we just created it if it didn't exist
        currentLevel = (currentLevel[part] as FolderNode).children;
      }
    }
  }
  return tree;
}

// --- Recursive Component to Render the Tree ---
/**
 * A recursive component that renders a level of the file tree.
 */
const FileTreeRecursive: React.FC<{
  nodes: FileTree;
  activeFile: string;
  onFileClick: (path: string) => void;
  openFolders: Set<string>;
  toggleFolder: (path: string) => void;
  level: number;
}> = ({ nodes, activeFile, onFileClick, openFolders, toggleFolder, level }) => {
  // Sort: folders first, then files, alphabetically
  const sortedEntries = Object.entries(nodes).sort(([, a], [, b]) => {
    if (a.type !== b.type) {
      return a.type === 'folder' ? -1 : 1;
    }
    return a.path.localeCompare(b.path);
  });

  return (
    <ul className="pl-4">
      {sortedEntries.map(([name, node]) => {
        const isFolder = node.type === 'folder';
        const isOpen = isFolder && openFolders.has(node.path);
        
        // Style for the active file
        const isActive = !isFolder && node.path === activeFile;
        const buttonClass = `
          w-full text-left p-1 rounded-md truncate
          text-sm font-mono flex items-center
          ${
            isActive
              ? 'bg-blue-600 text-white' // Active file
              : 'hover:bg-gray-700'     // Hover
          }
        `;

        return (
          <li key={node.path}>
            <button
              onClick={() => (isFolder ? toggleFolder(node.path) : onFileClick(node.path))}
              className={buttonClass}
              style={{ paddingLeft: `${level * 1}rem` }}
            >
              {/* Icon */}
              <span className="w-5 text-center mr-1">
                {isFolder ? (isOpen ? '▼' : '▶') : '📄'}
              </span>
              {name}
            </button>
            
            {/* --- Recursive Step --- */}
            {isFolder && isOpen && (
              <FileTreeRecursive
                nodes={(node as FolderNode).children}
                activeFile={activeFile}
                onFileClick={onFileClick}
                openFolders={openFolders}
                toggleFolder={toggleFolder}
                level={level + 1}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
};

// --- Main Component ---
/**
 * The main FileTree component that you'll import into your page.
 */
const FileTreeBrowser: React.FC<{
  fileMap: Map<string, string>;
  activeFile: string;
  onFileClick: (path: string) => void;
}> = ({ fileMap, activeFile, onFileClick }) => {
  
  // State to track which folders are open
  const [openFolders, setOpenFolders] = useState(new Set<string>());

  // Convert the flat fileMap keys into a nested tree structure
  const fileTree = useMemo(() => {
    const paths = Array.from(fileMap.keys());
    return buildFileTree(paths);
  }, [fileMap]); // Re-build only when the fileMap changes

  // Handler to open/close folders
  const toggleFolder = (path: string) => {
    setOpenFolders(prev => {
      const next = new Set(prev);
      if (next.has(path)) {
        next.delete(path);
      } else {
        next.add(path);
      }
      return next;
    });
  };

  return (
    <div className="p-2">
      <h2 className="text-lg font-bold mb-2 px-2">Files</h2>
      <FileTreeRecursive
        nodes={fileTree}
        activeFile={activeFile}
        onFileClick={onFileClick}
        openFolders={openFolders}
        toggleFolder={toggleFolder}
        level={0}
      />
    </div>
  );
};

export default FileTreeBrowser;