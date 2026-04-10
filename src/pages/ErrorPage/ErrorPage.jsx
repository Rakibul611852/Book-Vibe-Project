import React from "react";
import { Link, useRouteError } from "react-router";

const ErrorPage = () => {
  const error = useRouteError();

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h1 className="text-4xl font-bold text-red-600">Oops!</h1>
      <p className="mt-4 text-lg">Something went wrong.</p>

      <p className="mt-2 text-gray-500">
        {error?.statusText || error?.message}
      </p>

      <Link
        to="/"
        className="mt-6 px-4 py-2 bg-purple-600 text-white rounded"
      >
        Go Home
      </Link>
    </div>
  );
};

export default ErrorPage;