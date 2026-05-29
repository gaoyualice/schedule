import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const MaidCharacter = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isHovered, setIsHovered] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getTimeGreeting = () => {
    const hour = currentTime.getHours();
    if (hour >= 5 && hour < 12) {
      return '上午好！';
    } else if (hour >= 12 && hour < 18) {
      return '下午好！';
    } else {
      return '晚上好！';
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    setMessage(getTimeGreeting());
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setMessage('');
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {/* 消息气泡 */}
      {message && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 10 }}
          className="bg-white rounded-lg shadow-lg px-4 py-2 mb-4 max-w-xs relative"
        >
          <div className="text-sm text-gray-800 font-medium">{message}</div>
          <div className="absolute bottom-0 right-8 transform translate-y-full">
            <div className="w-0 h-0 border-l-[8px] border-r-[8px] border-t-[8px] border-l-transparent border-r-transparent border-t-white"></div>
          </div>
        </motion.div>
      )}

      {/* 蓝色云朵小人 */}
      <motion.div
        className="relative cursor-pointer"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          y: [0, -5, 0],
        }}
        transition={{
          y: {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
      >
        {/* 主云朵身体 */}
        <motion.div
          className="relative w-20 h-16"
          animate={isHovered ? { rotate: [0, -5, 5, 0] } : {}}
          transition={{ duration: 0.5 }}
        >
          {/* 主云朵形状 */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-300 to-blue-400 rounded-full opacity-90"></div>
          
          {/* 云朵细节 - 创建云朵形状 */}
          <div className="absolute -top-2 left-2 w-8 h-8 bg-gradient-to-br from-blue-300 to-blue-400 rounded-full opacity-90"></div>
          <div className="absolute -top-1 right-3 w-6 h-6 bg-gradient-to-br from-blue-300 to-blue-400 rounded-full opacity-90"></div>
          <div className="absolute -bottom-1 left-4 w-5 h-5 bg-gradient-to-br from-blue-300 to-blue-400 rounded-full opacity-90"></div>
          <div className="absolute -bottom-1 right-2 w-5 h-5 bg-gradient-to-br from-blue-300 to-blue-400 rounded-full opacity-90"></div>
          
          {/* 脸部特征 */}
          <div className="absolute inset-0 flex items-center justify-center">
            {/* 眼睛 */}
            <div className="absolute top-5 left-5 w-2 h-2 bg-gray-800 rounded-full"></div>
            <div className="absolute top-5 right-5 w-2 h-2 bg-gray-800 rounded-full"></div>
            
            {/* 嘴巴 */}
            <motion.div
              className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[4px] border-r-[4px] border-t-[6px] border-l-transparent border-r-transparent border-t-gray-800"
              animate={isHovered ? { scale: 1.2 } : { scale: 1 }}
            />
          </div>
        </motion.div>

        {/* 小云朵装饰 */}
        <motion.div
          className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-blue-200 to-blue-300 rounded-full opacity-80"
          animate={isHovered ? { y: [0, -3, 0] } : {}}
          transition={{ duration: 0.6, repeat: isHovered ? Infinity : 0 }}
        />
        <motion.div
          className="absolute -bottom-1 -left-2 w-4 h-4 bg-gradient-to-br from-blue-200 to-blue-300 rounded-full opacity-80"
          animate={isHovered ? { y: [0, -2, 0] } : {}}
          transition={{ duration: 0.8, repeat: isHovered ? Infinity : 0, delay: 0.2 }}
        />

        {/* 手臂云朵 */}
        <motion.div
          className="absolute top-6 -left-3 w-5 h-5 bg-gradient-to-br from-blue-300 to-blue-400 rounded-full opacity-90"
          animate={isHovered ? { rotate: [0, -20, 20, 0] } : {}}
          transition={{ duration: 0.4 }}
        />
        <motion.div
          className="absolute top-6 -right-3 w-5 h-5 bg-gradient-to-br from-blue-300 to-blue-400 rounded-full opacity-90"
          animate={isHovered ? { rotate: [0, 20, -20, 0] } : {}}
          transition={{ duration: 0.4 }}
        />
      </motion.div>

      {/* 装饰性星星 */}
      {isHovered && (
        <motion.div
          className="absolute -top-4 -right-4"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
        >
          <motion.div
            className="w-3 h-3 bg-yellow-400 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
      )}
    </div>
  );
};

export default MaidCharacter;
