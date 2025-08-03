import React from 'react'
import { useState } from 'react';
import { delay, easeInOut, motion } from "framer-motion"
import { Link } from 'react-router-dom';


const Navigation = () => {

const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const menuItems = [
    { name: "見どころ", to: "/highlights" },
    { name: "歴史", to: "/history" },
    { name: "お知らせ", to: "/news" },
    { name: "利用案内", to: "/access" },
    { name: "アクセス", to: "/access" },
    { name: "お問い合わせ", to: "/contact" }
  ];

const MotionLink = motion(Link);


  return (
    <>
    {/* タブレット以上 */}
    <motion.header
            className="flex justify-between lg:mt-[1vh] lg:font-bold font-yuji text-white bg-[#5c554f] "
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <Link to="/">
                <motion.h1
                    className='md:text-4xl font-bold lg:text-4xl xl:text-6xl md:ml-[2vw] md:mt-[2vh] lg:mt-[1vh] lg:ml-[2vw] xl:ml-[3vw] hidden md:block'
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    >
                    鏡花水月城
                </motion.h1>
              </Link>
                <motion.ul
                    className='flex gap-3 lg:text-xl xl:text-2xl lg:mt-[1.5vh] xl:mt-[2.5vh] lg:mr-[2vw] xl:mr-[2.5vw]'
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    >
              <Link to="/">
                    <motion.li
                        className='hidden lg:block'
                        whileHover={{ scale: 1.05, y: -2 }}
                        transition={{ duration: 0.2 }}
                        >
                        トップ
                    </motion.li>
              </Link>
              <Link to="/highlights">
                    <motion.li
                        className='hidden lg:block'
                        whileHover={{ scale: 1.05, y: -2 }}
                        transition={{ duration: 0.2 }}
                        >
                        見どころ
                    </motion.li>
              </Link>
              <Link to="/history">
                    <motion.li
                        className='hidden lg:block'
                        whileHover={{ scale: 1.05, y: -2 }}
                        transition={{ duration: 0.2 }}
                        >
                        歴史
                    </motion.li>
              </Link>
              <Link to="/access">
                    <motion.li
                        className='hidden lg:block'
                        whileHover={{ scale: 1.05, y: -2 }}
                        transition={{ duration: 0.2 }}
                        >
                        利用案内
                    </motion.li>
              </Link>
              <Link to="/access">
                    <motion.li
                        className='hidden lg:block'
                        whileHover={{ scale: 1.05, y: -2 }}
                        transition={{ duration: 0.2 }}
                        >
                        アクセス
                    </motion.li>
              </Link>
              <Link to="/">
                    <motion.li
                        className='hidden lg:block'
                        whileHover={{ scale: 1.05, y: -2 }}
                        transition={{ duration: 0.2 }}
                        >
                        お問い合わせ
                    </motion.li>
              </Link>
                </motion.ul>
        <motion.button
          onClick={toggleMenu}
          className="fixed top-4 right-4 z-50 w-12 h-12  bg-opacity-70 rounded-full flex flex-col justify-center items-center space-y-1 hover:bg-opacity-90 transition-all duration-300 lg:hidden"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          >
          <motion.div
            className={`w-6 md:w-9 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}
            animate={{
                rotate: isMenuOpen ? 45 : 0,
                y: isMenuOpen ? 6 : 0
            }}
            />
          <motion.div
            className={`w-6 md:w-9 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}
            animate={{ opacity: isMenuOpen ? 0 : 1 }}
            />
          <motion.div
            className={`w-6 md:w-9 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}
            animate={{
                rotate: isMenuOpen ? -45 : 0,
                y: isMenuOpen ? -6 : 0
            }}
            />
        </motion.button>

        {/* オーバーレイ */}
        {isMenuOpen && (
            <motion.div
            className="fixed inset-0 bg-white bg-opacity-50 z-40"
            onClick={toggleMenu}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            />
        )}

        {/* メニューパネル */}
        <motion.div
          className={`fixed top-0 right-0 h-full w-80 md:w-100 bg-[#5c554f] shadow-2xl z-50 transform transition-transform duration-300 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
          initial={{ x: '100%' }}
          animate={{ x: isMenuOpen ? 0 : '100%' }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          >
          <div className="h-full flex flex-col">
          {/* メニュータイトル */}
          <motion.div
            className=" flex justify-between mt-[4vh] mx-[3vw] "
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: isMenuOpen ? 1 : 0, y: isMenuOpen ? 0 : -20 }}
            transition={{ delay: 0.2 }}
            >
            <h2 className="text-white font-bold font-yuji text-2xl md:text-3xl text-center">
              <a href="#" onClick={() => setIsMenuOpen(false)} >鏡花水月城</a>
            </h2>
            <motion.button
              className='text-white text-3xl md:text-4xl font-bold font-yuji -mt-[1vh] md:mt-0'
              onClick={() => setIsMenuOpen(false)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              >
              ×
            </motion.button>
          </motion.div>
          <div className='mt-[6vh]'>
            <motion.div
              className="w-full h-0.5 bg-white opacity-50 mt-4"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: isMenuOpen ? 1 : 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              />

            {/* メニューアイテム */}
            <nav className="flex-1 space-y-2">
                          {menuItems.map((item, index) => (
                            <MotionLink
                              key={item.name}
                              to={item.to}
                              className="block px-4 py-3 text-white hover:text-white hover:bg-white hover:bg-opacity-10 rounded-lg transition-all duration-300 text-lg border-b border-gray-700 border-opacity-30"
                              onClick={toggleMenu}
                              initial={{ opacity: 0, x: 50 }}
                              animate={{
                                opacity: isMenuOpen ? 1 : 0,
                                x: isMenuOpen ? 0 : 50
                              }}
                              transition={{ delay: 0.4 + index * 0.1 }}
                              whileHover={{ x: 10 }}
                            >
                              <span className="flex items-center justify-between">
                                {item.name}
                                <span className="text-white text-sm">›</span>
                              </span>
                            </MotionLink>
                          ))}
                        </nav>
          </div>
          </div>
        </motion.div>
    </motion.header>
</>
    )
}

export default Navigation