import React, { useState } from 'react';
import { Brain, Clock, Calendar, CheckCircle, Lightbulb, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TimePlanningAssistant = ({ isVisible, onClose, onApplyPlan }) => {
  const [tasks, setTasks] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [suggestedPlan, setSuggestedPlan] = useState(null);

  // 智能时间规划算法
  const generateOptimalPlan = (taskText) => {
    const taskList = taskText.split('\n').filter(task => task.trim());
    
    // 任务优先级分类
    const urgentTasks = taskList.filter(task => 
      task.includes('紧急') || task.includes('马上') || task.includes('立即')
    );
    const importantTasks = taskList.filter(task => 
      task.includes('重要') || task.includes('关键') || task.includes('必须')
    );
    const normalTasks = taskList.filter(task => 
      !urgentTasks.includes(task) && !importantTasks.includes(task)
    );

    // 时间段分配
    const timeSlots = [
      { time: '09:00-10:30', period: '上午高效期', efficiency: 0.9 },
      { time: '10:45-12:00', period: '上午持续期', efficiency: 0.8 },
      { time: '14:00-15:30', period: '下午恢复期', efficiency: 0.7 },
      { time: '15:45-17:00', period: '下午稳定期', efficiency: 0.75 },
      { time: '19:00-20:30', period: '晚上专注期', efficiency: 0.6 }
    ];

    // 生成优化建议
    const plan = [];
    let slotIndex = 0;

    // 安排紧急任务
    urgentTasks.forEach(task => {
      if (slotIndex < timeSlots.length) {
        plan.push({
          task: task.replace(/[紧急|马上|立即]/g, '').trim(),
          timeSlot: timeSlots[slotIndex],
          priority: '紧急',
          estimatedDuration: '1-1.5小时',
          tips: '建议立即处理，避免影响其他任务进度'
        });
        slotIndex++;
      }
    });

    // 安排重要任务
    importantTasks.forEach(task => {
      if (slotIndex < timeSlots.length) {
        plan.push({
          task: task.replace(/[重要|关键|必须]/g, '').trim(),
          timeSlot: timeSlots[slotIndex],
          priority: '重要',
          estimatedDuration: '1-2小时',
          tips: '安排在高效时间段，确保有充足精力完成'
        });
        slotIndex++;
      }
    });

    // 安排普通任务
    normalTasks.forEach(task => {
      if (slotIndex < timeSlots.length) {
        plan.push({
          task: task.trim(),
          timeSlot: timeSlots[slotIndex],
          priority: '普通',
          estimatedDuration: '30分钟-1小时',
          tips: '可以在精力稍低的时间段完成'
        });
        slotIndex++;
      }
    });

    // 生成额外建议
    const additionalTips = [
      '建议每完成一个任务后休息5-10分钟',
      '复杂任务可以拆分为多个子任务',
      '预留一些弹性时间应对突发情况',
      '保持良好的作息，确保精力充沛'
    ];

    return { plan, additionalTips };
  };

  const handleAnalyze = () => {
    if (!tasks.trim()) return;
    
    setIsAnalyzing(true);
    setSuggestedPlan(null);
    
    // 模拟AI分析过程
    setTimeout(() => {
      const plan = generateOptimalPlan(tasks);
      setSuggestedPlan(plan);
      setIsAnalyzing(false);
    }, 2000);
  };

  const handleApplyPlan = () => {
    if (suggestedPlan) {
      onApplyPlan(suggestedPlan.plan);
      onClose();
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case '紧急': return 'text-red-600 bg-red-50 border-red-200';
      case '重要': return 'text-orange-600 bg-orange-50 border-orange-200';
      default: return 'text-blue-600 bg-blue-50 border-blue-200';
    }
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          onClick={e => e.stopPropagation()}
        >
          {/* 头部 */}
          <div className="flex items-center justify-between p-6 border-b">
            <div className="flex items-center">
              <Brain className="w-6 h-6 text-purple-600 mr-3" />
              <h2 className="text-xl font-semibold text-gray-800">智能时间规划助理</h2>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-6">
            {/* 任务输入区域 */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                请输入您的任务清单（每行一个任务）
              </label>
              <textarea
                value={tasks}
                onChange={(e) => setTasks(e.target.value)}
                placeholder="例如：&#10;完成项目报告（重要）&#10;回复客户邮件（紧急）&#10;整理会议资料&#10;准备明天的演示"
                className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 resize-none"
              />
            </div>

            {/* 分析按钮 */}
            <div className="flex justify-center mb-6">
              <button
                onClick={handleAnalyze}
                disabled={!tasks.trim() || isAnalyzing}
                className="flex items-center px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isAnalyzing ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    AI正在分析中...
                  </>
                ) : (
                  <>
                    <Brain className="w-5 h-5 mr-2" />
                    智能规划我的时间
                  </>
                )}
              </button>
            </div>

            {/* 分析结果 */}
            {suggestedPlan && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* 优化计划 */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <Clock className="w-5 h-5 mr-2 text-purple-600" />
                    推荐时间安排
                  </h3>
                  <div className="space-y-3">
                    {suggestedPlan.plan.map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`p-4 rounded-lg border ${getPriorityColor(item.priority)}`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center mb-2">
                              <span className="font-medium">{item.task}</span>
                              <span className="ml-2 text-xs px-2 py-1 rounded-full bg-white bg-opacity-70">
                                {item.priority}
                              </span>
                            </div>
                            <div className="text-sm space-y-1">
                              <p><strong>推荐时间：</strong>{item.timeSlot.period} ({item.timeSlot.time})</p>
                              <p><strong>预计用时：</strong>{item.estimatedDuration}</p>
                              <p><strong>建议：</strong>{item.tips}</p>
                            </div>
                          </div>
                          <CheckCircle className="w-5 h-5 mt-1 opacity-60" />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* 额外建议 */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <Lightbulb className="w-5 h-5 mr-2 text-yellow-500" />
                    优化建议
                  </h3>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <ul className="space-y-2">
                      {suggestedPlan.additionalTips.map((tip, index) => (
                        <li key={index} className="flex items-start">
                          <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          <span className="text-sm text-gray-700">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* 应用计划按钮 */}
                <div className="flex justify-center pt-4">
                  <button
                    onClick={handleApplyPlan}
                    className="flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <Calendar className="w-5 h-5 mr-2" />
                    应用此计划到日历
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default TimePlanningAssistant;
