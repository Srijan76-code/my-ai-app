"use client";

import React, { useMemo, useEffect } from 'react';
import { File, Folder, Tree } from "@/components/ui/file-tree";

// --- Type Definitions ---

// 1. The generic, intermediate tree structure
interface FileNode {
  type: 'file';
  path: string;
}
interface FolderNode {
  type: 'folder';
  path: string;
  children: { [name: string]: FileNode | FolderNode };
}
type GenericFileTree = { [name: string]: FileNode | FolderNode };

// 2. The structure magicui's `elements` prop expects
type MagicElement = {
  id: string; // We'll use the path as the ID
  isSelectable: boolean;
  name: string;
  children?: MagicElement[];
};

// --- Helper Functions ---

/**
 * Converts a flat list of paths into a generic nested tree structure.
 * This is our intermediate step.
 */
function buildGenericTree(paths: string[]): GenericFileTree {
  const tree: GenericFileTree = {};

  for (const path of paths) {
    const parts = path.split('/');
    let currentLevel: GenericFileTree = tree;
    let currentPath = '';

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      // Build the cumulative path for this node
      currentPath = i === 0 ? part : `${currentPath}/${part}`;
      const isLastPart = i === parts.length - 1;

      if (isLastPart) {
        // It's a file
        currentLevel[part] = { type: 'file', path: path };
      } else {
        // It's a folder
        if (!currentLevel[part]) {
          currentLevel[part] = {
            type: 'folder',
            path: currentPath, // The folder's own path
            children: {},
          };
        }
        currentLevel = (currentLevel[part] as FolderNode).children;
      }
    }
  }
  return tree;
}

/**
 * Recursively transforms our generic tree into the `elements` array
 * that magicui requires.
 */
function buildMagicElements(tree: GenericFileTree): MagicElement[] {
  // Sort: folders first, then files, alphabetically
  const sortedNames = Object.keys(tree).sort((a, b) => {
    const nodeA = tree[a];
    const nodeB = tree[b];
    if (nodeA.type !== nodeB.type) return nodeA.type === 'folder' ? -1 : 1;
    return a.localeCompare(b);
  });

  const elements: MagicElement[] = [];
  for (const name of sortedNames) {
    const node = tree[name];
    if (node.type === 'folder') {
      elements.push({
        id: node.path,
        isSelectable: true, // Folders are also selectable
        name: name,
        children: buildMagicElements(node.children), // Recurse
      });
    } else {
      elements.push({
        id: node.path,
        isSelectable: true, // Files are selectable
        name: name,
      });
    }
  }
  return elements;
}

/**
 * Recursively renders the JSX tree (<Folder> and <File>)
 * that magicui requires as children.
 */
function renderMagicTree(tree: GenericFileTree): React.ReactNode[] {
  // Sort: folders first, then files, alphabetically
  const sortedNames = Object.keys(tree).sort((a, b) => {
    // ... (Same sort as above)
    const nodeA = tree[a];
    const nodeB = tree[b];
    if (nodeA.type !== nodeB.type) return nodeA.type === 'folder' ? -1 : 1;
    return a.localeCompare(b);
  });

  return sortedNames.map(name => {
    const node = tree[name];
    if (node.type === 'folder') {
      return (
        <Folder element={name} value={node.path} key={node.path}>
          {/* Recurse */}
          {renderMagicTree(node.children)}
        </Folder>
      );
    } else {
      return (
        <File value={node.path} key={node.path}>
          <p>{name}</p>
        </File>
      );
    }
  });
}

// --- Main Component ---

interface MagicFileTreeBrowserProps {
  fileMap: Map<string, string>;
  activeFile: string;
  onFileClick: (path: string) => void;
}

export default function MagicTreeFile({
  fileMap,
  activeFile,
  onFileClick,
}: MagicFileTreeBrowserProps) {

  // 1. Transform the flat fileMap into all the structures we need.
  // We use useMemo so this only re-calculates when the fileMap changes.
  const { elements, treeJsx, expandedIds } = useMemo(() => {
    const paths = Array.from(fileMap.keys());
    const genericTree = buildGenericTree(paths);
    const magicElements = buildMagicElements(genericTree);
    const magicTreeJsx = renderMagicTree(genericTree);
    
    // Get all folder IDs for default expansion
    const allExpandedIds = magicElements
      .flatMap(el => el.children ? [el.id, ...el.children.map(c => c.id)] : [el.id]);

    return {
      elements: magicElements,
      treeJsx: magicTreeJsx,
      expandedIds: allExpandedIds,
    };
  }, [fileMap]);





  return (
    <Tree
      className="p-2"
      elements={elements}
      initialSelectedId={activeFile} // Highlight the active file
      initialExpandedItems={expandedIds} // Expand all folders by default
      onSelectChange={(id) => {
        if (fileMap.has(id)) {
          onFileClick(id);
        }
      }}
    >
      {/* Render the nested JSX tree */}
      {treeJsx}
    </Tree>
  );
}
