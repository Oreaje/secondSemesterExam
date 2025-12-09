function Editor({ content, setMarkdown }) {
  return (
     <div className="flex-1 flex flex-col  bg-gray-800 h-full text-lg uppercase rounded-xl shadow-lg  overflow-hidden">
      <h2 className="text-xl  md:text-2xl font-bold mb-2 p-4rcase text-amber-400 tracking-wide">Editor</h2>
    
      <textarea
        className="flex-1 w-full p-4 bg-gray-700 text-gray-100 font-mono text-sm md:text-base resize-none outline-none overflow-auto placeholder-gray-400"
        placeholder="Write markdown here..."
        
        onChange={(e) =>  setMarkdown(e.target.value)} 
        value={content}
      />
    </div>
  
    

  );
}
export default Editor;
