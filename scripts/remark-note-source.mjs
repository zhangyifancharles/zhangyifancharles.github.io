/** Mark a closing line such as "— from a seminar" so it can be set apart from the text. */
export default function remarkNoteSource() {
  return (tree) => {
    const last = tree.children.findLast((node) => node.type === 'paragraph');
    if (last && last !== tree.children[0] && /^(—|--) /.test(last.children[0]?.value ?? '')) last.data = { ...last.data, hProperties: { className: ['note-source'] } };
  };
}
