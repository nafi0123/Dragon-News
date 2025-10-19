import React from "react";

const Career = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-4xl font-bold text-center mb-6 border-b-4 border-red-500 inline-block pb-2">
        Careers at The Dragon News
      </h2>

      <p className="text-gray-700 text-lg leading-relaxed mb-8 text-center">
        Join <span className="font-semibold">The Dragon News</span> and be part
        of a dynamic team shaping the future of digital journalism.  
        We believe in empowering voices, encouraging creativity, and delivering
        stories that make a difference.
      </p>

      <div className="grid md:grid-cols-2 gap-8 items-center">
        {/* Left: Image */}
        <div>
          <img
            className="rounded-2xl shadow-lg"
            src="https://img.freepik.com/free-photo/group-people-working-out-business-plan-office_1303-15784.jpg?t=st=1739935200~exp=1739938800~hmac=a40b0a2e7c4a4b9e24a99e05f30383b1dc2f45a6d4b44a4a91a5d50511c93f45&w=1380"
            alt="Career Opportunities"
          />
        </div>

        {/* Right: Text content */}
        <div>
          <h3 className="text-2xl font-semibold mb-4 text-gray-800">
            Why Work With Us?
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-3">
            <li>Collaborative and inclusive newsroom culture</li>
            <li>Opportunities for professional growth and training</li>
            <li>Freedom to explore creative storytelling ideas</li>
            <li>Competitive salary and flexible work environment</li>
          </ul>

          <p className="mt-5 text-gray-700">
            Whether you're a journalist, editor, designer, or developer —
            The Dragon News welcomes passionate individuals ready to make
            meaningful impact through journalism.
          </p>
        </div>
      </div>

      {/* Job Openings Section */}
      <div className="mt-10">
        <h3 className="text-2xl font-semibold text-center mb-4 text-gray-800">
          Current Openings
        </h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Job Card 1 */}
          <div className="p-5 bg-white shadow-md rounded-2xl border hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-2">News Reporter</h4>
            <p className="text-gray-600 mb-3">
              We’re looking for a passionate reporter to cover national and
              international stories.
            </p>
            <p className="text-sm text-gray-500">📍 Location: Dhaka</p>
          </div>

          {/* Job Card 2 */}
          <div className="p-5 bg-white shadow-md rounded-2xl border hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-2">Content Editor</h4>
            <p className="text-gray-600 mb-3">
              Edit and shape powerful stories with a focus on accuracy and tone.
            </p>
            <p className="text-sm text-gray-500">📍 Location: Remote</p>
          </div>

          {/* Job Card 3 */}
          <div className="p-5 bg-white shadow-md rounded-2xl border hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-2">Graphic Designer</h4>
            <p className="text-gray-600 mb-3">
              Help visualize stories with creative infographics and layouts.
            </p>
            <p className="text-sm text-gray-500">📍 Location: Dhaka</p>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="mt-10 text-center">
        <h3 className="text-xl font-semibold mb-2 text-gray-800">
          Interested in joining us?
        </h3>
        <p className="text-gray-600">
          Send your CV and portfolio to{" "}
          <span className="font-medium text-red-600">
            career@dragonnews.com
          </span>
        </p>
      </div>
    </div>
  );
};

export default Career;
