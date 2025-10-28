// This function converts the AI's flat array output
// into the nested FileSystemTree object.

// AI Output type (for clarity)
type AiFile = {
  path: string;
  contents: string;
};

// WebContainer's expected type
type FileSystemTree = {
  [key: string]: {
    file: {
      contents: string;
    };
  } | {
    directory: FileSystemTree;
  };
};

export function FromAiResponseToFileStruture(files: AiFile[]): FileSystemTree {
  const tree: FileSystemTree = {};

  for (const file of files) {
    const parts = file.path.split("/");
    let currentLevel: FileSystemTree = tree;

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const isLastPart = i === parts.length - 1;

      if (isLastPart) {
        // This is the file
        currentLevel[part] = {
          file: {
            contents: file.contents,
          },
        };
      } else {
        // This is a directory
        if (!currentLevel[part]) {
          // Create directory if it doesn't exist
          currentLevel[part] = {
            directory: {},
          };
        }
        // Move down into the directory
        currentLevel = (currentLevel[part] as { directory: FileSystemTree })
          .directory;
      }
    }
  }

  return tree;
}

// HOW TO USE IT (on your client-side):
// const json = await parseTheStreamedResponse(result);
// const fileSystemTree = buildFileSystemTree(json.files);
// await webContainerInstance.mount(fileSystemTree);`