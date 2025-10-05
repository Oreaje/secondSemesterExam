import { useState } from 'react'
import ErrorBoundary from "./component/ErrorBoundary";
import Editor from './component/editor'
import Preview from './component/preview'


function App() {
   const [markdown, setMarkdown] = useState("# Hello, Markdown!");
 
  return (
    <>
      <main className='flex flex-col md:flex-row h-screen gap-4 p-2 bg-gray-900'>
        <Editor content = {markdown} setMarkdown={setMarkdown} />
        <Preview  content ={markdown} />
      </main>
    </>
   
  );
}

export default App
