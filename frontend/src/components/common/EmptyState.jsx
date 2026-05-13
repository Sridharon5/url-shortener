function EmptyState({ message }) {
  return (
    <div className="bg-white shadow p-10 text-center">

      <h2 className="text-2xl font-semibold text-slate-500">
        {message}
      </h2>

    </div>
  );
}

export default EmptyState;