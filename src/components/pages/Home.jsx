import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold mb-4">Welcome to User Management App</h1>
      <Link
        to="/users"
        className="btn btn-primary"
      >
        Go to Users
      </Link>
    </div>
  );
}
