import footer from "../../assets/logo-footer.png";

const Footer = () => {
  return (
    <div className="bg-black pb-10 pt-72 md:pt-64">
      <div className="w-10/12 mx-auto">
        <div className="flex justify-center">
          <img src={footer} alt="" />
        </div>

        <div className="lg:flex justify-between space-y-10 lg:gap-10">
          <div className="space-y-3 mt-10">
            <h4 className="text-white text-xl font-bold">About us</h4>
            <p className="text-gray-500">
              We are a passionate team dedicated to <br /> providing the best
              services to our customers.
            </p>
          </div>
          <div className="space-y-3">
            <h4 className="text-white text-xl font-bold">Quick Links</h4>
            <ul className="space-y-3 ml-3">
              <li className="text-gray-500">
                <a href="">Home</a>
              </li>
              <li className="text-gray-500">
                <a href="">Services</a>
              </li>
              <li className="text-gray-500">
                <a href="">Team</a>
              </li>
              <li className="text-gray-500">
                <a href="">Schedules</a>
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-white text-xl font-bold">Subscribe</h4>
            <p className="text-gray-500">
              Subscribe to our newsletter for the latest updates.
            </p>
            <div className="space-x-2 space-y-3 items-center">
              <input
                className="p-3 border border-gray-500 rounded-lg"
                type="text"
                placeholder="Enter your email"
              />
              <button className="btn bg-gradient-to-r from-[#f8b500]">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-5 lg:mt-10 space-y-3">
        <hr className="border border-gray-800" />
        <p className="text-gray-500 w-10/12 mx-auto text-center">
          @2024 Your Company All Rights Reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
