// Flattens Atlassian Document Format (Jira v3 rich text) into plain text.
export function adfToText(node) {
  if (!node) return '';
  if (typeof node === 'string') return node;
  if (node.type === 'text') return node.text || '';
  if (node.type === 'hardBreak') return '\n';
  if (node.type === 'mention') return node.attrs?.text || '';
  if (node.type === 'inlineCard') return node.attrs?.url || '';

  const inner = (node.content || []).map(adfToText).join('');
  switch (node.type) {
    case 'paragraph':
    case 'heading':
    case 'codeBlock':
    case 'blockquote':
      return `${inner}\n`;
    case 'listItem':
      return `• ${inner.trim()}\n`;
    default:
      return inner;
  }
}
