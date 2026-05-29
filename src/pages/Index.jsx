import { useCalendarEvents } from '../hooks/useCalendarEvents';
import MaidCharacter from '../components/MaidCharacter';
import TranscriptDisplay from '../components/TranscriptDisplay';
import { Brain, Mic, Calendar, Plus, Settings } from 'lucide-react';
import { parseVoiceCommand } from '../utils/voiceParser';
import { useVoiceRecognition } from '../hooks/useVoiceRecognition';
import React, { useEffect, useState } from 'react';
import CalendarView from '../components/CalendarView';
import VoiceButton from '../components/VoiceButton';
import EventList from '../components/EventList';
import TimePlanningAssistant from '../components/TimePlanningAssistant';
const Index = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [lastCommand, setLastCommand] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [showPlanningAssistant, setShowPlanningAssistant] = useState(false);

  const {
    isListening,
    transcript,
    startListening,
    stopListening,
    isSupported
  } = useVoiceRecognition();

  const {
    events,
    isLoading,
    addEvent,
    removeEvent,
    isAddingEvent
  } = useCalendarEvents();

  // 处理语音转录完成
  useEffect(() => {
    if (transcript && !isListening) {
      const command = parseVoiceCommand(transcript);
      handleVoiceCommand(command);
    }
  }, [transcript, isListening]);

  const handleVoiceCommand = (command) => {
    switch (command.action) {
      case 'add':
        if (command.event.title) {
          addEvent(command.event);
          setLastCommand(`已添加事件: ${command.event.title}`);
          setShowSuccess(true);
          setTimeout(() => setShowSuccess(false), 3000);
        }
        break;
      
      case 'delete':
        if (command.eventTitle) {
          const eventToDelete = events.find(event => 
            event.title.includes(command.eventTitle) ||
            command.eventTitle.includes(event.title)
          );
          if (eventToDelete) {
            removeEvent(eventToDelete.id);
            setLastCommand(`已删除事件: ${eventToDelete.title}`);
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 3000);
          }
        }
        break;
      
      case 'view':
        if (command.type === 'day') {
          setSelectedDate(command.date);
          setLastCommand(`已切换到 ${command.date.toLocaleDateString('zh-CN')} 的视图`);
        }
        break;
      
      default:
        console.log('无法识别的指令:', command);
    }
  };

  // 处理应用智能计划
  const handleApplyPlan = (planItems) => {
    planItems.forEach(item => {
      const [startTime] = item.timeSlot.time.split('-');
      const event = {
        title: item.task,
        date: new Date(),
        time: startTime,
        description: `优先级: ${item.priority}\n预计用时: ${item.estimatedDuration}\n${item.tips}`
      };
      addEvent(event);
    });
    
    setLastCommand(`已添加 ${planItems.length} 个优化后的任务到日历`);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleAddSampleEvent = () => {
    const sampleEvent = {
      title: '示例会议',
      date: new Date(),
      time: '14:00',
      description: '这是一个示例事件，您可以删除或修改它'
    };
    addEvent(sampleEvent);
    setLastCommand('已添加示例事件');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  if (!isSupported) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-8 bg-white rounded-lg shadow-lg">
          <Mic className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-800 mb-4">浏览器不支持语音识别</h1>
          <p className="text-gray-600 mb-6">
            请使用支持语音识别的现代浏览器（如Chrome、Edge等）
          </p>
          <button
            onClick={handleAddSampleEvent}
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            手动添加示例事件
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 头部 */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Calendar className="w-8 h-8 text-blue-500 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">语音日历</h1>
            </div>
            <div className="flex items-center space-x-4">
              {showSuccess && (
                <div className="bg-green-100 text-green-800 px-4 py-2 rounded-lg text-sm">
                  {lastCommand}
                </div>
              )}
              <button
                onClick={() => setShowPlanningAssistant(true)}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                智能规划
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 语音控制区域 */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8 text-center">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            语音控制您的日历
          </h2>
          
          <VoiceButton
            isListening={isListening}
            onStart={startListening}
            onStop={stopListening}
            disabled={isAddingEvent}
          />
          
          <div className="mt-6 text-sm text-gray-600 max-w-md mx-auto">
            <p className="mb-2">试试这样说：</p>
            <ul className="text-left space-y-1">
              <li>• "添加明天下午3点开会"</li>
              <li>• "删除明天的会议"</li>
              <li>• "查看本周的事件"</li>
              <li>• "创建下周一的团队会议"</li>
            </ul>
          </div>
        </div>

        {/* 转录显示 */}
        <TranscriptDisplay
          transcript={transcript}
          isListening={isListening}
          lastCommand={lastCommand}
        />

        {/* 主要内容区域 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 日历视图 */}
          <div>
            <CalendarView
              events={events}
              selectedDate={selectedDate}
              onDateSelect={setSelectedDate}
            />
          </div>

          {/* 事件列表 */}
          <div>
            <EventList
              events={events}
              selectedDate={selectedDate}
              onDeleteEvent={removeEvent}
            />
          </div>
        </div>

        {/* 使用说明 */}
        <div className="mt-8 bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">使用说明</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-blue-800">
            <div>
              <h4 className="font-medium mb-2">添加事件</h4>
              <p>说"添加/新建/创建 + 事件名称 + 时间"</p>
              <p className="text-blue-600 mt-1">例：添加明天下午3点开会</p>
            </div>
            <div>
              <h4 className="font-medium mb-2">删除事件</h4>
              <p>说"删除/移除/取消 + 事件名称"</p>
              <p className="text-blue-600 mt-1">例：删除明天的会议</p>
            </div>
            <div>
              <h4 className="font-medium mb-2">查看事件</h4>
              <p>说"查看/显示/列出 + 时间范围"</p>
              <p className="text-blue-600 mt-1">例：查看本周的事件</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* 智能时间规划助理 */}
      <TimePlanningAssistant
        isVisible={showPlanningAssistant}
        onClose={() => setShowPlanningAssistant(false)}
        onApplyPlan={handleApplyPlan}
      />
      
      {/* 女仆小人 */}
      <MaidCharacter />
    </div>
  );
};

export default Index;
