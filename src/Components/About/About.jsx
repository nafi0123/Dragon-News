import React from "react";

const About = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-4xl font-bold text-center mb-6 border-b-4 border-red-500 inline-block pb-2">
        About The Dragon News
      </h2>

      <p className="text-gray-700 text-lg leading-relaxed mb-8 text-center">
        Welcome to <span className="font-semibold">The Dragon News</span> — your
        trusted source for the latest, most reliable, and unbiased news from
        Bangladesh and around the world. We are committed to journalism{" "}
        <span className="italic">“Without Fear or Favour.”</span>
      </p>

      <div className="grid md:grid-cols-2 gap-8 items-center">
        {/* Left: Image */}
        <div>
          <img
            className="rounded-2xl shadow-lg"
            src="https://img.freepik.com/free-photo/modern-newspaper-composition_23-2149160911.jpg?t=st=1739934000~exp=1739937600~hmac=05d951a40aa015348a9a72e3215b8f7b65cf4e50e94c5850f74719c80db0849b&w=1380"
            alt="About Dragon News"
          />
        </div>

        {/* Right: Text content */}
        <div>
          <h3 className="text-2xl font-semibold mb-4 text-gray-800">
            Our Mission
          </h3>
          <p className="text-gray-700 mb-4">
            Our mission is to bring accurate, fast, and impartial news to our
            readers. We believe journalism is not just about reporting but also
            about responsibility — keeping people informed and inspired.
          </p>
          <p className="text-gray-700 mb-4">
            The Dragon News covers politics, business, technology, health,
            sports, and entertainment — offering deep insights, thoughtful
            analysis, and stories that matter.
          </p>
          <p className="text-gray-700">
            Thank you for trusting us as your daily source of news and
            inspiration.
          </p>
        </div>
      </div>

      <div className="mt-10 text-center">
        <h3 className="text-xl font-semibold mb-2 text-gray-800">
          Contact Information
        </h3>
        <p className="text-gray-600">📧 Email: contact@dragonnews.com</p>
        <p className="text-gray-600">📞 Phone: +880-1234-567890</p>
        <p className="text-gray-600">
          🏢 Address: 45, Media Center, Dhaka, Bangladesh
        </p>
      </div>
    </div>
  );
};

export default About;
