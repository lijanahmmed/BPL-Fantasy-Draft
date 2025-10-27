import Footer from "../Footer/Footer";

const Newsletter = () => {
  return (
    <div className="relative">
      <div className="absolute w-full -mt-48">
        <section
          className="w-10/12 mx-auto mt-10 bg-cover bg-no-repeat rounded-3xl text-center items-center py-20 bg-blue-50"
          style={{
            backgroundImage: "url(https://i.ibb.co.com/y0sBdVD/bg-shadow.png)",
          }}
        >
          <div className="mx-auto w-10/12 space-y-5">
            <h1 className="text-xl md:text-2xl font-bold">
              Subscribe to our Newsletter
            </h1>
            <p className="text-gray-600">
              Get the latest updates and news right in your inbox!
            </p>
            <div className="space-x-2 space-y-2">
              <input
                className="border-2 border-gray-300 rounded-xl p-3"
                type="text"
                placeholder="Enter your email"
              />
              <button className="btn bg-gradient-to-r from-[#f8b500]">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default Newsletter;
