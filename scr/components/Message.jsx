import React,{useState} from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {Check,Copy,Download,RefreshCw,UserRound,Sparkles} from 'lucide-react';
import hljs from 'highlight.js';
function MarkdownCode({inline,className,children,...props}){
 const code=String(children).replace(/\n$/,'');
 if(inline)return <code className="inline-code" {...props}>{children}</code>;
 const language=(/language-(\w+)/.exec(className||'')||[])[1];
 const highlighted=language&&hljs.getLanguage(language)?hljs.highlight(code,{language}).value:hljs.highlightAuto(code).value;
 function download(){const url=URL.createObjectURL(new Blob([code],{type:'text/plain'}));const a=document.createElement('a');a.href=url;a.download=`gluse-code.${language||'txt'}`;a.click();URL.revokeObjectURL(url);}
 return <div className="code-wrap"><div className="code-head"><span>{language||'code'}</span><button onClick={()=>navigator.clipboard.writeText(code)}><Copy size={13}/> Sao chép</button><button onClick={download}><Download size={13}/> Tải</button></div><pre><code className="hljs" dangerouslySetInnerHTML={{__html:highlighted}}/></pre></div>;
}
export default function Message({message,onRegenerate,onEdit}){
 const [copied,setCopied]=useState(false);
 async function copy(){await navigator.clipboard.writeText(message.content||'');setCopied(true);setTimeout(()=>setCopied(false),1200);}
 return <article className={`message-row ${message.role}`}>
  <div className={`avatar ${message.role==='assistant'?'ai-avatar':''}`}>{message.role==='assistant'?<Sparkles size={17}/>:<UserRound size={17}/>}</div>
  <div className="message-body"><div className="message-label">{message.role==='assistant'?'GLUSE GPT':'Bạn'}</div>
   {message.pending?<div className="thinking"><i/><i/><i/><span>Đang suy nghĩ</span></div>:<div className="markdown"><ReactMarkdown remarkPlugins={[remarkGfm]} components={{code:MarkdownCode}}>{message.content}</ReactMarkdown></div>}
   {message.role==='assistant'&&!message.pending&&<div className="message-actions"><button onClick={copy}>{copied?<Check size={14}/>:<Copy size={14}/>} {copied?'Đã sao chép':'Sao chép'}</button>{onRegenerate&&<button onClick={onRegenerate}><RefreshCw size={14}/> Tạo lại</button>}</div>}
   {message.role==='user'&&onEdit&&<div className="message-actions"><button onClick={onEdit}>Chỉnh sửa</button></div>}
  </div>
 </article>;
}
