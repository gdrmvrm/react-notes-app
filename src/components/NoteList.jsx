import Note from './Note';

const NoteList = ({ notes, deleteNote }) => {
  if (notes.length === 0) {
    return <p className='text-center text-gray-500'>No notes yet</p>;
  }

  return (
    <div className='space-y-4'>
      {notes.map((note) => {
        return <Note key={note.id} deleteNote={deleteNote} note={note} />;
      })}
    </div>
  );
};

export default NoteList;
