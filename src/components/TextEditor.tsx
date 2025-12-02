// 'use client';

// import React, { useEffect, useMemo, useRef, useState } from 'react';
// import dynamic from 'next/dynamic';
// import { useTheme } from '@/contexts/ThemeContext';
// import type { Jodit } from 'jodit';

// // Dynamic import for client-side only
// const JoditEditor = dynamic(
//   async () => {
//     const editorModule = await import('jodit-react');
//     return editorModule.default;
//   },
//   {
//     ssr: false,
//     loading: () => (
//       <div className="rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-card)] px-4 py-6 text-center text-sm text-[var(--color-text-muted)]">
//         Loading editor...
//       </div>
//     ),
//   }
// );

// interface TextEditorProps {
//   value: string;
//   onChange: (value: string) => void;
//   placeholder?: string;
// }

// export default function TextEditor({ value, onChange, placeholder }: TextEditorProps) {
//   const editorRef = useRef<Jodit | null>(null); // Use Jodit for ref
//   const { theme } = useTheme();
//   const [isMounted, setIsMounted] = useState(false);

//   // Load Jodit CSS dynamically
//   useEffect(() => {
//     setIsMounted(true);
//     const linkId = 'jodit-stylesheet';
//     if (!document.getElementById(linkId)) {
//       const linkEl = document.createElement('link');
//       linkEl.id = linkId;
//       linkEl.rel = 'stylesheet';
//       linkEl.href = 'https://cdn.jsdelivr.net/npm/jodit@4.2.24/es2015/jodit.min.css';
//       document.head.appendChild(linkEl);
//     }
//   }, []);

//   const config = useMemo(
//     () => ({
//       readonly: false,
//       minHeight: 220,
//       placeholder: placeholder || 'Enter content...',
//       theme: theme === 'dark' ? 'dark' : 'default',
//       toolbarAdaptive: false,
//       buttons: [
//         'bold',
//         'italic',
//         'underline',
//         'strikethrough',
//         '|',
//         'ul',
//         'ol',
//         '|',
//         'link',
//         'image',
//         '|',
//         'fontsize',
//         'brush',
//         'align',
//         'undo',
//         'redo',
//         'eraser',
//       ],
//       style: {
//         background: 'var(--color-card)',
//         color: 'var(--color-text)',
//         fontSize: '16px',
//       },
//     }),
//     [placeholder, theme]
//   );

//   if (!isMounted) {
//     return (
//       <div className="rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-card)] px-4 py-6 text-center text-sm text-[var(--color-text-muted)]">
//         Loading editor...
//       </div>
//     );
//   }

//   return (
//     <div suppressHydrationWarning className="text-editor">
//       <JoditEditor
//         ref={editorRef}
//         value={value}
//         config={config}
//         onBlur={(content: string) => onChange(content)}
//         onChange={(content: string) => onChange(content)} // Fixed type
//       />
//     </div>
//   );
// }

'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { useTheme } from '@/contexts/ThemeContext';
import type { Jodit } from 'jodit';

const JoditEditor = dynamic(
  async () => {
    const editorModule = await import('jodit-react');
    return editorModule.default;
  },
  {
    ssr: false,
    loading: () => (
      <div className="rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-card)] px-4 py-6 text-center text-sm text-[var(--color-text-muted)]">
        Loading editor...
      </div>
    ),
  }
);

interface TextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function TextEditor({ value, onChange, placeholder }: TextEditorProps) {
  const editorRef = useRef<Jodit | null>(null);
  const { theme } = useTheme();
  // const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // setIsMounted(true);

    const linkId = 'jodit-styles';
    if (!document.getElementById(linkId)) {
      const linkEl = document.createElement('link');
      linkEl.id = linkId;
      linkEl.rel = 'stylesheet';
      linkEl.href = 'https://cdn.jsdelivr.net/npm/jodit@4.2.24/es2015/jodit.min.css';
      document.head.appendChild(linkEl);
    }
  }, []);

  const config = useMemo(
    () => ({
      readonly: false,
      minHeight: 220,
      placeholder: placeholder || 'Enter content...',
      theme: theme === 'dark' ? 'dark' : 'default',
      toolbarAdaptive: false,
      buttons: [
        'bold',
        'italic',
        'underline',
        'strikethrough',
        '|',
        'ul',
        'ol',
        '|',
        'link',
        'image',
        '|',
        'fontsize',
        'brush',
        'align',
        'undo',
        'redo',
        'eraser',
      ],
      style: {
        background: 'var(--color-card)',
        color: 'var(--color-text)',
        fontSize: '16px',
      },
    }),
    [placeholder, theme]
  );

    const isClient = typeof window !== "undefined";
  if (!isClient) {
    return (
      <div className="rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-card)] px-4 py-6 text-center text-sm text-[var(--color-text-muted)]">
        Loading editor...
      </div>
    );
  }

  return (
    <div suppressHydrationWarning className="text-editor">
      <JoditEditor
        ref={editorRef}
        value={value}
        config={config}
        onBlur={(content) => onChange(content)}
        onChange={(content) => onChange(content)}
      />
    </div>
  );
}
