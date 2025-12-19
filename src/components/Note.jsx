const Note = ({ note, deleteNote }) => {
  return (
    <div
      style={{
        borderLeftColor:
          note.priority === 'High'
            ? 'red'
            : note.priority === 'Medium'
            ? 'orange'
            : 'green'
      }}
      className='p-4 bg-white rounded-lg shadow-md border-l-4'
    >
      <h3 className='text-lg font-bold'>{note.title}</h3>
      <p className='text-sm tex-gray-600'>
        <strong>Category:</strong> {note.category}
      </p>
      <p className='text-sm tex-gray-600'>
        <strong>Priority:</strong> {note.priority}
      </p>
      <p className='mt-2'>{note.description}</p>
      <button
        className='mt-3 text-red-500 text-sm cursor-pointer 
    transition hover:text-red-700'
        onClick={() => deleteNote(note.id)}
      >
        🗑️ Delete
      </button>
    </div>
  );
};

export default Note;
