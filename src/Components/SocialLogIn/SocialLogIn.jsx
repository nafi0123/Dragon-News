import React, { useContext, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { AuthContext } from "../../provider/AuthProvider";

const SocialLogIn = () => {
  const [error, setError] = useState("");
  const { singInWithGithub, singInWithGoogle, user } = useContext(AuthContext);

  if (user) {
    return null;
  }

 
  const handleWithGoogle = () => {
    setError(""); 
    singInWithGoogle()
      .then((result) => {
        console.log("Google login success:", result.user);
      })
      .catch((error) => {
        console.error(error.message);
        setError("Google login failed. Please try again!");
      });
  };


  const handleWithGitHub = () => {
    setError(""); 
    singInWithGithub()
      .then((result) => {
        console.log("GitHub login success:", result.user);
      })
      .catch((error) => {
        console.error(error.message);
        setError("GitHub login failed. Please try again!");
      });
  };

  return (
    <div className="w-full max-w-sm mx-auto text-center mt-6">
      <h2 className="font-bold mb-5 text-lg text-gray-700">Login With</h2>

      {/* error message */}
      {error && (
        <p className="bg-red-100 text-red-600 border border-red-300 px-3 py-2 rounded-lg mb-4 text-sm">
          ⚠️ {error}
        </p>
      )}

      <div className="space-y-3">
        <button
          className="btn btn-secondary btn-outline w-full flex items-center justify-center gap-2"
          onClick={handleWithGoogle}
        >
          <FcGoogle size={24} /> Login with Google
        </button>

        <button
          className="btn btn-outline btn-primary w-full flex items-center justify-center gap-2"
          onClick={handleWithGitHub}
        >
          <FaGithub size={24} /> Login with GitHub
        </button>
      </div>
    </div>
  );
};

export default SocialLogIn;
