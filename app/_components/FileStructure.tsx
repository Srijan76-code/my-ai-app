// 'use client';

// import React, { useState, useEffect } from 'react';
// import { WebContainer } from '@webcontainer/api';

// type WebContainerFile = {
//   file: { contents: string };
// };

// type WebContainerDirectory = {
//   directory: { [key: string]: WebContainerEntry };
// };

// type WebContainerEntry = WebContainerFile | WebContainerDirectory;

// type FileSystemState = {
//   [key: string]: WebContainerEntry;
// } | null;

// interface FileTreeEntryProps {
//   name: string;
//   entry: WebContainerEntry;
//   onFileSelect: (path: string, content: string) => void;
//   path: string;
// }

// interface FileTreeProps {
//   system: FileSystemState;
//   onFileSelect: (path: string, content: string) => void;
// }

// interface SelectedFile {
//   path: string | null;
//   content: string;
// }

// interface FileStructureProps {
//   prompt: string;
//   triggerGeneration: number;
// }

// // Hardcoded valid files as fallback
// const VALID_FILES = {
//   'package.json': `{
//   "name": "react-vite-app",
//   "private": true,
//   "version": "0.0.0",
//   "type": "module",
//   "scripts": {
//     "dev": "vite",
//     "build": "vite build",
//     "preview": "vite preview"
//   },
//   "dependencies": {
//     "react": "^18.2.0",
//     "react-dom": "^18.2.0"
//   },
//   "devDependencies": {
//     "@vitejs/plugin-react": "^4.2.1",
//     "vite": "^5.0.8"
//   }
// }`,
//   'vite.config.js': `import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// export default defineConfig({
//   plugins: [react()],
// })`,
//   'index.html': `<!DOCTYPE html>
// <html lang="en">
//   <head>
//     <meta charset="UTF-8" />
//     <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//     <title>Vite + React</title>
//   </head>
//   <body>
//     <div id="root"></div>
//     <script type="module" src="/src/main.jsx"></script>
//   </body>
// </html>`,
//   'main.jsx': `import React from 'react'
// import ReactDOM from 'react-dom/client'
// import App from './App.jsx'
// import './index.css'

// ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>,
// )`,
//   'App.jsx': `import { useState } from 'react'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <div className="app">
//       <h1>Counter App</h1>
//       <div className="counter">
//         <button onClick={() => setCount(count - 1)}>-</button>
//         <span>{count}</span>
//         <button onClick={() => setCount(count + 1)}>+</button>
//       </div>
//     </div>
//   )
// }

// export default App`,
//   'index.css': `* {
//   margin: 0;
//   padding: 0;
//   box-sizing: border-box;
// }

// body {
//   font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   min-height: 100vh;
//   background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
// }

// .app {
//   background: white;
//   padding: 3rem;
//   border-radius: 1rem;
//   box-shadow: 0 20px 60px rgba(0,0,0,0.3);
//   text-align: center;
// }

// h1 {
//   color: #333;
//   margin-bottom: 2rem;
// }

// .counter {
//   display: flex;
//   gap: 2rem;
//   align-items: center;
//   justify-content: center;
// }

// button {
//   width: 50px;
//   height: 50px;
//   font-size: 24px;
//   border: none;
//   background: #667eea;
//   color: white;
//   border-radius: 50%;
//   cursor: pointer;
//   transition: all 0.2s;
// }

// button:hover {
//   background: #764ba2;
//   transform: scale(1.1);
// }

// span {
//   font-size: 48px;
//   font-weight: bold;
//   color: #667eea;
//   min-width: 100px;
// }`
// };

// function FileTreeEntry({ name, entry, onFileSelect, path }: FileTreeEntryProps) {
//   const currentPath = `${path}/${name}`.replace(/^\//, '');

//   if ('directory' in entry) {
//     return (
//       <details open className="pl-4 font-mono text-sm">
//         <summary className="cursor-pointer list-none flex items-center gap-1 hover:bg-gray-700 rounded-md px-1 text-gray-300">
//           <svg width="12" height="12" viewBox="0 0 24 24"><path fill="currentColor" d="M10 4H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8c0-1.11-.9-2-2-2h-8l-2-2z"></path></svg>
//           {name}
//         </summary>
//         {Object.entries(entry.directory).map(([childName, childEntry]) => (
//           <FileTreeEntry
//             key={childName}
//             name={childName}
//             entry={childEntry}
//             onFileSelect={onFileSelect}
//             path={currentPath}
//           />
//         ))}
//       </details>
//     );
//   }

//   return (
//     <div
//       className="pl-8 flex items-center gap-1 cursor-pointer hover:bg-gray-700 rounded-md px-1 font-mono text-sm"
//       onClick={() => onFileSelect(currentPath, entry.file.contents)}
//     >
//       <svg width="12" height="12" viewBox="0 0 24 24"><path fill="currentColor" d="M6 2c-1.11 0-2 .89-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6H6z"></path></svg>
//       <span className="text-gray-400">{name}</span>
//     </div>
//   );
// }

// function FileTree({ system, onFileSelect }: FileTreeProps) {
//   if (!system) {
//     return <div className="text-gray-500 animate-pulse">Generating file system...</div>;
//   }
//   return (
//     <div className="flex flex-col gap-1">
//       {Object.entries(system).map(([name, entry]) => (
//         <FileTreeEntry key={name} name={name} entry={entry} onFileSelect={onFileSelect} path="" />
//       ))}
//     </div>
//   );
// }

// function fixFileSystem(fs: FileSystemState): FileSystemState {
//   if (!fs) return fs;

//   const fixed = { ...fs };

//   // Fix package.json
//   if (fixed['package.json']?.file) {
//     fixed['package.json'].file.contents = VALID_FILES['package.json'];
//   }

//   // Fix vite.config.js
//   if (fixed['vite.config.js']?.file) {
//     fixed['vite.config.js'].file.contents = VALID_FILES['vite.config.js'];
//   }

//   // Fix index.html
//   if (fixed['index.html']?.file) {
//     fixed['index.html'].file.contents = VALID_FILES['index.html'];
//   }

//   // Fix src directory files
//   if (fixed['src']?.directory) {
//     const srcDir = fixed['src'].directory;
    
//     if (srcDir['main.jsx']?.file) {
//       srcDir['main.jsx'].file.contents = VALID_FILES['main.jsx'];
//     }
    
//     if (srcDir['App.jsx']?.file) {
//       srcDir['App.jsx'].file.contents = VALID_FILES['App.jsx'];
//     }
    
//     if (srcDir['index.css']?.file) {
//       srcDir['index.css'].file.contents = VALID_FILES['index.css'];
//     }
//   }

//   return fixed;
// }

// export default function FileStructure({ prompt, triggerGeneration }: FileStructureProps) {
//   const [fileSystem, setFileSystem] = useState<FileSystemState>(null);
//   const [selectedFile, setSelectedFile] = useState<SelectedFile>({ path: null, content: '' });
//   const [isLoading, setIsLoading] = useState<boolean>(false);
//   const [error, setError] = useState<string | null>(null);
//   const [webcontainerInstance, setWebcontainerInstance] = useState<WebContainer | null>(null);
//   const [serverUrl, setServerUrl] = useState<string>('');
//   const [isWebContainerReady, setIsWebContainerReady] = useState<boolean>(false);

//   useEffect(() => {
//     if (triggerGeneration === 0) return;

//     async function consumeStream() {
//       try {
//         setIsLoading(true);
//         setError(null);
//         setFileSystem(null);
//         setIsWebContainerReady(false);

//         const response = await fetch('/api/chat', {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({ prompt }),
//         });

//         if (!response.ok || !response.body) {
//           throw new Error(`API Error: ${response.status} ${response.statusText}`);
//         }

//         const reader = response.body.getReader();
//         const decoder = new TextDecoder();
//         let buffer = '';
//         let latestFileSystem: FileSystemState = null;

//         while (true) {
//           const { done, value } = await reader.read();
//           if (done) break;

//           const chunk = decoder.decode(value, { stream: true });
//           buffer += chunk;

//           const lines = buffer.split('\n');
//           buffer = lines.pop() || '';

//           for (const line of lines) {
//             if (line.trim() === '') continue;
//             try {
//               const partialObject = JSON.parse(line);
//               latestFileSystem = partialObject;
//               setFileSystem(latestFileSystem);
//             } catch (e) {
//               console.warn('Could not parse JSON chunk:', line, e);
//             }
//           }
//         }

//         // Fix file system with valid files before mounting
//         if (latestFileSystem) {
//           const fixedFileSystem = fixFileSystem(latestFileSystem);
//           setFileSystem(fixedFileSystem);
//           await mountToWebContainer(fixedFileSystem);
//         }
//       } catch (err: any) {
//         setError(err.message);
//         console.error('Error consuming stream:', err);
//       } finally {
//         setIsLoading(false);
//       }
//     }

//     consumeStream();
//   }, [triggerGeneration, prompt]);

//   const mountToWebContainer = async (fs: FileSystemState) => {
//     try {
//       console.log('Mounting to WebContainer...', fs);
      
//       // Boot WebContainer
//       const webcontainer = await WebContainer.boot();
//       setWebcontainerInstance(webcontainer);

//       // Mount the file system
//       await webcontainer.mount(fs!);
//       console.log('File system mounted successfully');

//       // Install dependencies
//       const installProcess = await webcontainer.spawn('npm', ['install']);
//       installProcess.output.pipeTo(
//         new WritableStream({
//           write(data) {
//             console.log('Install:', data);
//           },
//         })
//       );
//       await installProcess.exit;
//       console.log('Dependencies installed');

//       // Run dev server
//       const devProcess = await webcontainer.spawn('npm', ['run', 'dev']);
//       devProcess.output.pipeTo(
//         new WritableStream({
//           write(data) {
//             console.log('Dev server:', data);
//           },
//         })
//       );

//       // Wait for server to be ready
//       webcontainer.on('server-ready', (port, url) => {
//         console.log('Server ready at:', url);
//         setServerUrl(url);
//         setIsWebContainerReady(true);
//       });

//     } catch (err: any) {
//       console.error('Error mounting to WebContainer:', err);
//       setError(`WebContainer error: ${err.message}`);
//     }
//   };

//   const handleFileSelect = (path: string, content: string) => {
//     setSelectedFile({ path, content });
//   };

//   return (
//     <div className="bg-black text-white h-screen flex flex-col">
//       <div className="flex h-1/2 border-b border-gray-700">
//         <aside className="w-1/3 p-4 border-r border-gray-700 bg-[#0D0D0D] overflow-y-auto">
//           <h2 className="text-lg font-bold mb-4 px-1">File Explorer</h2>
//           {error ? (
//             <div className="text-red-400 px-1">Error: {error}</div>
//           ) : (
//             <FileTree system={fileSystem} onFileSelect={handleFileSelect} />
//           )}
//         </aside>

//         <main className="w-2/3 p-4 flex flex-col">
//           <h2 className="text-lg font-bold mb-4">Editor</h2>
//           <div className="bg-[#0D0D0D] rounded-lg p-4 flex-1 overflow-auto font-mono text-sm">
//             {selectedFile.path ? (
//               <>
//                 <div className="text-yellow-400 mb-2">{selectedFile.path}</div>
//                 <pre className="whitespace-pre-wrap">{selectedFile.content}</pre>
//               </>
//             ) : (
//               <div className="text-gray-500 h-full flex items-center justify-center">
//                 {isLoading ? 'Generating project...' : 'Select a file to view its content.'}
//               </div>
//             )}
//           </div>
//         </main>
//       </div>

//       <div className="h-1/2 bg-[#0D0D0D] p-4 flex flex-col">
//         <h2 className="text-lg font-bold mb-4">Preview</h2>
//         {isWebContainerReady && serverUrl ? (
//           <iframe
//             src={serverUrl}
//             className="w-full h-full bg-white rounded-lg"
//             title="WebContainer Preview"
//           />
//         ) : (
//           <div className="flex-1 flex items-center justify-center text-gray-500">
//             {isLoading ? (
//               <div className="text-center">
//                 <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mb-4 mx-auto"></div>
//                 <p>Booting WebContainer and installing dependencies...</p>
//               </div>
//             ) : fileSystem ? (
//               <p>Preparing preview...</p>
//             ) : (
//               <p>No preview available yet</p>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

