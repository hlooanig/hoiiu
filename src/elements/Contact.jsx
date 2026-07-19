import { FaFacebookF, FaTiktok, FaInstagram } from "react-icons/fa";

function Contact() {
  return (
    <section
      className="bg-pink-50 py-20 px-6 md:px-16 scroll-mt-24"
      id="contact"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-didot text-4xl md:text-5xl tracking-[0.1em] mb-6">
          CONTACT
        </h2>

        <p className="text-gray-600 mb-10">Bạn có thể tìm mình ở đây nè 💕</p>

        {/* ICONS */}
        <div className="flex justify-center gap-8 text-2xl">
          <a
            href="https://www.facebook.com/thanhhoifhehehihi"
            className="w-14 h-14 flex items-center justify-center rounded-full bg-white shadow-md hover:scale-110 hover:bg-pink-100 transition duration-300"
          >
            <FaFacebookF className="text-blue-600" />
          </a>

          <a
            href="https://www.tiktok.com/@hoaivacuocsongcuacoay"
            className="w-14 h-14 flex items-center justify-center rounded-full bg-white shadow-md hover:scale-110 hover:bg-pink-100 transition duration-300"
          >
            <FaTiktok />
          </a>

          <a
            href="https://www.instagram.com/hoai.thanhhoangg/"
            className="w-14 h-14 flex items-center justify-center rounded-full bg-white shadow-md hover:scale-110 hover:bg-pink-100 transition duration-300"
          >
            <FaInstagram className="text-pink-500" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
