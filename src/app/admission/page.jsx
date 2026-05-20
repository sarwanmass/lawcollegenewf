export default function Admission() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center text-blue-900 mb-8">Admissions</h1>
      
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Are You Ready to Apply?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          The college has created and maintained an academic atmosphere that enables a student's growth to the fullest extent. The college is recognized by the Government of Karnataka, approved by the Bar Council of India and is affiliated to the Karnataka State Law University, Hubli. The College operates out of a modern, well-equipped campus located in the heart of the city. Dedicated faculty of highly qualified academicians provides a thorough understanding of the subjects and the professional skills are imparted and knowledge is supplemented by guest lectures by leading advocates.
        </p>
        <button className="bg-blue-800 text-white font-bold py-3 px-6 rounded shadow hover:bg-blue-900">
          Click Here to Apply Online
        </button>
      </section>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Admission Procedure</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            <li>Candidates shall fill in an online application.</li>
            <li>Status of the application shall be updated through email/SMS.</li>
            <li>Call/Visit the college office for completing admission formalities.</li>
            <li>Candidates must submit their application in the prescribed form in the office on or before the due date.</li>
            <li><strong>Selection Process:</strong> 3-5 Years course based on first-come-first-serve basis. Personal Interviews shall be held for other candidates.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Documents Required</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            <li>Marks card of SSLC, PUC, and Degree (for 3-year law course).</li>
            <li>Transfer Certificate.</li>
            <li>Caste Certificate (in case of SC/ST/BT/OBC).</li>
            <li>Three passport-size photographs.</li>
          </ul>
          <h3 className="font-semibold mt-4">For Foreign/Out-of-State Students:</h3>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            <li>Migration Certificate & Eligibility Certificate.</li>
            <li>Visa, Passport, Medical, and Study Certificates.</li>
          </ul>
        </div>
      </div>

      <section className="mt-12 bg-gray-50 p-6 rounded-lg">
        <h2 className="text-2xl font-semibold mb-4">College Facilities & Highlights</h2>
        <div className="grid md:grid-cols-2 gap-4 text-gray-700">
          <ul className="list-disc pl-5 space-y-2">
            <li>Qualified & Experienced faculty.</li>
            <li>Well-equipped Library and E-Archive facility.</li>
            <li>Online library facility.</li>
            <li>Well-equipped Moot Court.</li>
            <li>Reading room facility with journals, newspapers, and periodicals.</li>
          </ul>
          <ul className="list-disc pl-5 space-y-2">
            <li>Special lecture classes and group discussions.</li>
            <li>Counseling on career guidance.</li>
            <li>Seminars/Workshops on the latest legal issues.</li>
            <li>Co-curricular activities: Sports, NSS, Jail Visits, and Mediation Centre visits.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
