export const getLanguageFromFileName = (fileName: string) => {
  const extension = fileName.split('.').pop();
  switch (extension) {
    case 'ts':
    case 'tsx':
      return 'typescript';
    case 'js':
    case 'jsx':
      return 'javascript';
    case 'json':
      return 'json';
    case 'html':
      return 'html';
    case 'css':
      return 'css'; // Added CSS
    case 'md':
      return 'markdown'; // Added Markdown
    default:
      return 'plaintext';
  }
};
