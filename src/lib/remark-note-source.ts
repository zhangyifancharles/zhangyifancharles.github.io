interface Node { type?: string; value?: string; children?: Node[]; data?: { hProperties?: Record<string, unknown> }; }

/** Mark a closing line such as "— from a seminar" so it can be set apart from the text. */
export default function remarkNoteSource() {
  return ({ children = [] }: Node) => {
    const last = children.findLast((node) => node.type === 'paragraph');
    if (last && last !== children[0] && /^(—|--) /.test(last.children?.[0]?.value ?? '')) last.data = { ...last.data, hProperties: { className: ['note-source'] } };
  };
}
