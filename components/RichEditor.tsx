'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import TextAlign from '@tiptap/extension-text-align';
import Underline from '@tiptap/extension-underline';
import Placeholder from '@tiptap/extension-placeholder';
import { useCallback, useState, useEffect } from 'react';

interface RichEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

function EditorToolbar({ editor }: { editor: any }) {
  // 图片上传处理
  const handleImageUpload = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.click();

    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;

      // 先本地预览
      const reader = new FileReader();
      reader.onload = () => {
        editor?.chain().focus().setImage({ src: reader.result as string }).run();
      };
      reader.readAsDataURL(file);

      // 上传到服务器
      const formData = new FormData();
      formData.append('file', file);

      try {
        const res = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });

        if (res.ok) {
          const data = await res.json();
          // 删除刚插入的，替换为服务器图片
          editor?.chain().focus().undo().run();
          editor?.chain().focus().setImage({ src: data.url }).run();
        }
      } catch (error) {
        console.error('Upload failed:', error);
      }
    };
  }, [editor]);

  // 链接处理
  const setLink = useCallback(() => {
    const previousUrl = editor?.getAttributes('link').href;
    const url = window.prompt('URL', previousUrl);

    if (url === null) return;

    if (url === '') {
      editor?.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }

    editor?.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  }, [editor]);

  const ToolbarButton = ({ 
    onClick, 
    isActive = false, 
    disabled = false,
    title,
    children 
  }: { 
    onClick: () => void; 
    isActive?: boolean; 
    disabled?: boolean;
    title?: string;
    children: React.ReactNode;
  }) => (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`p-1.5 sm:p-2 rounded transition-colors text-sm ${
        isActive 
          ? 'bg-blue-100 text-blue-600' 
          : 'hover:bg-gray-100 text-gray-700'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {children}
    </button>
  );

  return (
    <div className="bg-gray-50 border-b border-gray-300 p-2 flex flex-wrap items-center gap-1">
      {/* 字体格式 */}
      <div className="flex items-center gap-0.5 pr-2 border-r border-gray-300">
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBold().run()}
          isActive={editor.isActive('bold')}
          title="加粗 (Ctrl+B)"
        >
          <span className="font-bold">B</span>
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleItalic().run()}
          isActive={editor.isActive('italic')}
          title="斜体 (Ctrl+I)"
        >
          <span className="italic">I</span>
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          isActive={editor.isActive('underline')}
          title="下划线 (Ctrl+U)"
        >
          <span className="underline">U</span>
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleStrike().run()}
          isActive={editor.isActive('strike')}
          title="删除线"
        >
          <span className="line-through">S</span>
        </ToolbarButton>
      </div>

      {/* 标题 */}
      <div className="flex items-center gap-1 px-2 border-r border-gray-300">
        <select
          value={editor.isActive('heading', { level: 1 }) ? '1' : 
                 editor.isActive('heading', { level: 2 }) ? '2' : 
                 editor.isActive('heading', { level: 3 }) ? '3' : '0'}
          onChange={(e) => {
            const val = e.target.value;
            if (val === '0') {
              editor.chain().focus().setParagraph().run();
            } else {
              editor.chain().focus().toggleHeading({ level: parseInt(val) as 1|2|3 }).run();
            }
          }}
          className="px-2 py-1 border border-gray-300 rounded text-xs sm:text-sm hover:border-gray-400"
        >
          <option value="0">正文</option>
          <option value="1">标题1</option>
          <option value="2">标题2</option>
          <option value="3">标题3</option>
        </select>
      </div>

      {/* 列表 */}
      <div className="flex items-center gap-0.5 px-2 border-r border-gray-300">
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          isActive={editor.isActive('bulletList')}
          title="无序列表"
        >
          <span>•</span>
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          isActive={editor.isActive('orderedList')}
          title="有序列表"
        >
          <span>1.</span>
        </ToolbarButton>
      </div>

      {/* 对齐 */}
      <div className="flex items-center gap-0.5 px-2 border-r border-gray-300">
        <ToolbarButton
          onClick={() => editor.chain().focus().setTextAlign('left').run()}
          isActive={editor.isActive({ textAlign: 'left' })}
          title="左对齐"
        >
          <span>⬅</span>
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().setTextAlign('center').run()}
          isActive={editor.isActive({ textAlign: 'center' })}
          title="居中"
        >
          <span>⬌</span>
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().setTextAlign('right').run()}
          isActive={editor.isActive({ textAlign: 'right' })}
          title="右对齐"
        >
          <span>➡</span>
        </ToolbarButton>
      </div>

      {/* 链接和图片 */}
      <div className="flex items-center gap-0.5 pl-2">
        <ToolbarButton
          onClick={setLink}
          isActive={editor.isActive('link')}
          title="链接"
        >
          <span>🔗</span>
        </ToolbarButton>
        <ToolbarButton
          onClick={handleImageUpload}
          title="图片"
        >
          <span>🖼️</span>
        </ToolbarButton>
      </div>

      {/* 清除格式 */}
      <div className="flex items-center gap-0.5 pl-2 border-l border-gray-300">
        <ToolbarButton
          onClick={() => editor.chain().focus().clearNodes().unsetAllMarks().run()}
          title="清除格式"
        >
          <span>✕</span>
        </ToolbarButton>
      </div>
    </div>
  );
}

export default function RichEditor({ value, onChange, placeholder }: RichEditorProps) {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      Image.configure({
        inline: true,
        allowBase64: true,
      }),
      Link.configure({
        openOnClick: false,
      }),
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Underline,
      Placeholder.configure({
        placeholder: placeholder || '在这里编写内容...',
      }),
    ],
    content: value || '',
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  // 更新内容
  useEffect(() => {
    if (editor && mounted && value !== editor.getHTML()) {
      editor.commands.setContent(value || '');
    }
  }, [value, editor, mounted]);

  if (!mounted) {
    return (
      <div className="min-h-[300px] border border-gray-300 rounded-lg bg-gray-50 flex items-center justify-center">
        <span className="text-gray-400">加载编辑器...</span>
      </div>
    );
  }

  if (!editor) {
    return (
      <div className="min-h-[300px] border border-gray-300 rounded-lg bg-gray-50 flex items-center justify-center">
        <span className="text-gray-400">加载中...</span>
      </div>
    );
  }

  return (
    <div className="border border-gray-300 rounded-lg overflow-hidden bg-white">
      <EditorToolbar editor={editor} />
      <EditorContent 
        editor={editor} 
        className="min-h-[300px] p-4 prose max-w-none focus:outline-none"
      />
      <style jsx global>{`
        .ProseMirror {
          outline: none;
          min-height: 300px;
        }
        .ProseMirror p {
          margin: 0.5em 0;
        }
        .ProseMirror h1 {
          font-size: 2em;
          font-weight: bold;
          margin: 0.67em 0;
        }
        .ProseMirror h2 {
          font-size: 1.5em;
          font-weight: bold;
          margin: 0.75em 0;
        }
        .ProseMirror h3 {
          font-size: 1.17em;
          font-weight: bold;
          margin: 0.83em 0;
        }
        .ProseMirror ul, .ProseMirror ol {
          padding-left: 1.5em;
          margin: 0.5em 0;
        }
        .ProseMirror li {
          margin: 0.25em 0;
        }
        .ProseMirror a {
          color: #3b82f6;
          text-decoration: underline;
        }
        .ProseMirror img {
          max-width: 100%;
          height: auto;
          margin: 0.5em 0;
        }
        .ProseMirror p.is-editor-empty:first-child::before {
          content: attr(data-placeholder);
          float: left;
          color: #adb5bd;
          pointer-events: none;
          height: 0;
        }
      `}</style>
    </div>
  );
}
