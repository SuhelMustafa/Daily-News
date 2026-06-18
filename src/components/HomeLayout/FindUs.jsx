import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

function FindUs() {
  return (
    <div>
      <h1 className="font-bold mb-5">Find Us On</h1>

      <div className="">
        <div className="join join-vertical w-full">
          <button className="btn bg-base-100 justify-start  join-item"> <FaFacebook/> Facebook</button>
          <button className="btn bg-base-100 justify-start  join-item"> <FaTwitter/> Twitter</button>
          <button className="btn bg-base-100 justify-start  join-item"> <FaInstagram/> Instagram</button>
        </div>
      </div>
    </div>
  );
}

export default FindUs;
