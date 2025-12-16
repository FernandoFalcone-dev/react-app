interface CodeBlockProps {
  code: string
}

export default function CodeBlock({ code }: CodeBlockProps) {
  return (
    <pre style={{
      backgroundColor: '#f5f5f5',
      padding: '15px',
      borderRadius: '8px',
      overflow: 'auto',
      fontSize: '14px',
      fontFamily: 'Courier New, monospace',
      border: '1px solid #ddd',
    }}>
      <code>{code}</code>
    </pre>
  )
}
