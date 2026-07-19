function About() {
  return (
    <section className="bg-white py-20 px-6 md:px-16 scroll-mt-24" id="about">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* TEXT */}
        <div>
          <h2 className="font-didot text-4xl md:text-5xl tracking-[0.1em] mb-6">
            ABOUT ME
          </h2>

          <p className="text-gray-600 leading-relaxed mb-4">
            Xin chào, mình là
            <span className="font-medium text-pink-500"> Thanh Hoài </span> 💕
            Một người khá là nhẹ nhàng, thích những điều xinh xắn và luôn tìm
            niềm vui trong những điều nhỏ bé mỗi ngày.
          </p>

          <p className="text-gray-600 leading-relaxed mb-4">
            Mình thích chụp ảnh 📸, nghe nhạc 🎧, chơi bóng rổ 🏀 và đôi khi là
            ngồi yên để tận hưởng cảm xúc của riêng mình. Với mình, mỗi khoảnh
            khắc đều đáng yêu theo một cách rất riêng ✨
          </p>

          <p className="text-gray-600 leading-relaxed">
            Đây là một góc nhỏ để mình lưu giữ những điều dễ thương, một chút kỷ
            niệm và một chút “Thanh Hoài” ở trong đó 🌷
          </p>
        </div>

        {/* IMAGES */}
        <div className="grid grid-cols-2 gap-4">
          <img
            className="w-full h-[250px] object-cover rounded-xl"
            alt=""
            src="/htth2.jpg"
          />
          <img
            className="w-full h-[250px] object-cover rounded-xl mt-10"
            alt=""
            src="/htth3.png"
          />
          <img
            className="col-span-2 w-full h-[300px] object-cover rounded-xl"
            alt=""
            src="/htth4.png"
          />
        </div>
      </div>
    </section>
  );
}

export default About;
