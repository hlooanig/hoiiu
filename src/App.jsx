import "./index.css";
import Navbar from "./elements/Navbar";
import About from "./elements/About";
import Contact from "./elements/Contact";
import Footer from "./elements/Footpage";
import GlowingFlowers from "./elements/flower/GlowingFlowers";

function App() {
  return (
    <div className="bg-black/95">
      {" "}
      {/* Đặt màu nền tối để match với vườn hoa */}
      <Navbar />
      <section
        className="relative h-screen w-full overflow-hidden scroll-mt-24"
        id="home"
      >
        {/* Background image */}
        <img src="/htth1.jpg" className="w-full h-full object-cover" alt="" />

        {/* Overlay (làm ảnh dịu hơn) */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Text */}
        <div className="absolute inset-0 flex items-center justify-end px-10">
          <div className="text-right">
            <h1
              className="font-didot
              text-4xl sm:text-5xl md:text-7xl lg:text-8xl
              text-white
              tracking-wide md:tracking-[0.1em]
              leading-tight"
            >
              THANH HOÀI
            </h1>

            <p className="mt-4 text-pink-400 text-xl tracking-wide">
              &#10084; Love & Elegance
            </p>
          </div>
        </div>
      </section>
      <About />
      {/* --- PHẦN VƯỜN HOA VÀ THƯ TAY --- */}
      <section id="flowers" className="relative w-full">
        <GlowingFlowers />
      </section>
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
