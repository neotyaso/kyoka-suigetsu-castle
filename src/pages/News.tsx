import {  easeInOut, motion } from "framer-motion"

const newsData = [
  {
    id: 1,
    date: "2025-07-28",
    title: "特設展示「白墨に浮かぶ戦国の記憶」公開開始",
    description: "墨絵で再現された戦国時代の世界を、オンラインで体験できる特設ページを公開しました。",
  },
  {
    id: 2,
    date: "2025-07-14",
    title: "公式サイト、リニューアルオープン！",
    description: "現代的な感性で表現する“和の美”をテーマに、サイトデザインを全面刷新しました。",
  },
  {
    id: 3,
    date: "2025-06-30",
    title: "墨絵アニメーション作品「影、揺らぐ」公開",
    description: "墨の濃淡で描く幻想的なアニメーション作品を、YouTubeにて一般公開しました。",
  },
  {
    id: 4,
    date: "2025-06-01",
    title: "展示企画「無声の記憶」、準備開始",
    description: "次回のオンライン展示に向けた制作がスタート。テーマは“失われた風景と記憶。",
  },
]

const itemVariants = {
  hidden: {opacity: 0, y: 20},
  visible: (i: number ) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.5,
      ease: "easeOut",
    }
  })
}

const News = () => {
  return (
    <section className="bg-[url('/images/historys/bg_sui.png')] bg-cover">
      <div className="relative w-full h-[25vh] md:h-[35vh] lg:h-[45vh] xl:h-[64vh]">
        <motion.img
        initial={{opacity:0}}
        animate={{opacity:1}}
        transition={{duration:0.7, ease:easeInOut}}
          src="/images/info/news_top.jpg"
          alt="鶴の画像"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/7 z-10" />
      </div>
      <h2 className="text-center font-bold font-yuji text-gray-700 mt-[4vh] xl:mt-[6vh]   text-3xl md:text-4xl lg:text-5xl xl:text-6xl">お知らせ</h2>
      <div className="space-y-6 xl:space-y-10 mx-[4vw] mt-[5vh] xl:mt-[6vh]">
        {newsData.map((item, index) => (
          <motion.div
            key={item.id}
            className="p-[6vw] rounded-lg shadow-md bg-white/40"
            custom={index}
            initial="hidden"
            whileInView="visible"
            viewport={{once: true, amount: 0.3}}
            variants={itemVariants as any}>
            <p className="text-sm md:text-base lg:text-lg xl:text-xl text-gray-700 mb-[1vh]">{item.date}</p>
            <h3 className="text-xl lg:text-2xl xl:text-3xl  font-semibold mb-[2vh]">{item.title}</h3>
            <p className="text-gray-700 lg:text-lg xl:text-xl">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default News
