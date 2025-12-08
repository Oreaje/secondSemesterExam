import { marked } from "marked";
import DOMPurify from "dompurify";

function Preview({ content }) {
  const textMarked = DOMPurify.sanitize(marked.parse(content));
  console.log(textMarked);
  return (
    <div className="flex-1 flex flex-col bg-gray-800 rounded-xl shadow-lg overflow-hidden">
    <h2 className="text-xl md:text-2xl font-bold mb-2 p-4 uppercase text-amber-400 tracking-wide">Preview</h2>

  <div
    className="flex-1 p-4 overflow-auto prose prose-invert break-words scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-900"
    dangerouslySetInnerHTML={{ __html: textMarked }}
  />
 </div>

  );
}
export default Preview;
