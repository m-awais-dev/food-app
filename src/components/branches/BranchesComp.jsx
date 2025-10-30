import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

const branches = [
  {
    id: 1,
    branch: "Kotla Arab Ali Khan",
    company: "STONE BAKE",
    timing: "10:00am TO 01:00am",
    address: "Near Best Group Of College Bembhar Road Kotla Arab Ali Khan",
    latitude: 32.8175,
    longitude: 74.0667,
    phones: ["0310-4720333", "0303-2700333"],
    email: "stoneBake.com",
  },
  {
    id: 2,
    branch: "Barnalah",
    company: "STONE BAKE",
    timing: "10:00am TO 01:00am",
    address: "Muslim Shopping Mall Awan Shareef Road Barnalah",
    latitude: 32.5843,
    longitude: 73.8578,
    phones: ["0325-1920333", "0340-1220333"],
    email: "stoneBake.com",
  },
  {
    id: 3,
    branch: "Qadra Abad",
    company: "STONE BAKE",
    timing: "10:00am TO 01:00am",
    address: "Near Old Bus Stand Qanchi Chownk (Pahllia Road) Qadra Abad",
    latitude: 32.4112,
    longitude: 74.1311,
    phones: ["054-6542233", "0304-6120333"],
    email: "stoneBake.com",
  },
  {
    id: 4,
    branch: "Malakwal",
    company: "STONE BAKE",
    timing: "10:00am TO 01:00am",
    address: "Mandi Baha-Ul-Din Road, Near Zari Tarakyati Bank Malakwal",
    latitude: 32.5541,
    longitude: 73.2115,
    phones: ["054-6582092", "0343-4720333"],
    email: "stoneBake.com",
  },
];

const BranchesComp = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* ✅ More responsive grid: 1 → 2 → 3 → 4 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-center">
          {branches.map((branch) => (
            <div
              key={branch.id}
              className="bg-[#e9e9e9] max-w-[300px] w-full h-[423px] gap-4 p-8 shadow-md transition-all duration-300 hover:bg-primary hover:text-white cursor-pointer mx-auto"
            >
              <h4 className="text-lg">{branch.branch}</h4>
              <h2 className="text-2xl font-bold">{branch.company}</h2>
              <p className="mt-4 font-medium">{branch.timing}</p>
              <p className="mt-2 text-sm leading-relaxed underline">
                Address: {branch.address}
              </p>
              <p className="text-sm mt-2">Latitude: {branch.latitude}</p>
              <p className="text-sm mb-3">Longitude: {branch.longitude}</p>

              <div className="space-y-1">
                <p className="flex items-center gap-2">
                  <FaPhoneAlt className="text-lg" /> {branch.phones[0]}
                </p>
                <p className="flex items-center gap-2">
                  <FaWhatsapp className="text-lg" /> {branch.phones[1]}
                </p>
              </div>

              <p className="mt-3 text-sm">
                office:{" "}
                <a
                  href={`mailto:${branch.email}`}
                  className="underline hover:text-white"
                >
                  {branch.email}
                </a>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BranchesComp;
