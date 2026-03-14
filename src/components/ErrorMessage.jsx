export default function ErrorMessage({ message }) {
  return (
    <div className="text-center text-red-500 mt-10">
      {message}
    </div>
  );
}