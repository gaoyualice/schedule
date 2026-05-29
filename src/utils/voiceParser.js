import { parse, format, addDays, addWeeks, addMonths, isToday, isTomorrow } from 'date-fns';
import { zhCN } from 'date-fns/locale';

export const parseVoiceCommand = (transcript) => {
  const text = transcript.toLowerCase().trim();
  
  // 检测操作类型
  let action = 'unknown';
  if (text.includes('添加') || text.includes('新建') || text.includes('创建') || text.includes('设置')) {
    action = 'add';
  } else if (text.includes('删除') || text.includes('移除') || text.includes('取消')) {
    action = 'delete';
  } else if (text.includes('查看') || text.includes('显示') || text.includes('列出')) {
    action = 'view';
  }

  // 解析添加事件
  if (action === 'add') {
    return parseAddEvent(text);
  }
  
  // 解析删除事件
  if (action === 'delete') {
    return parseDeleteEvent(text);
  }
  
  // 解析查看事件
  if (action === 'view') {
    return parseViewEvent(text);
  }

  return { action: 'unknown', confidence: 0 };
};

const parseAddEvent = (text) => {
  const result = {
    action: 'add',
    confidence: 0.8,
    event: {
      title: '',
      date: new Date(),
      time: '',
      description: ''
    }
  };

  // 提取事件标题
  const titlePatterns = [
    /(?:添加|新建|创建|设置)(?:事件|提醒|日程)["']?([^"']*?)["']?(?:在|于|时间|日期)/,
    /(?:添加|新建|创建|设置)["']?([^"']*?)["']?(?:提醒|事件|日程)/,
    /(?:提醒我|记得)(?:要|做)?["']?([^"']*?)["']?(?:在|于|时间|日期)/
  ];

  for (const pattern of titlePatterns) {
    const match = text.match(pattern);
    if (match) {
      result.event.title = match[1].trim();
      break;
    }
  }

  // 如果没有提取到标题，使用整个文本作为标题
  if (!result.event.title) {
    result.event.title = text.replace(/(?:添加|新建|创建|设置|提醒我|记得)/g, '').trim();
  }

  // 解析日期
  result.event.date = parseDate(text);
  
  // 解析时间
  result.event.time = parseTime(text);

  return result;
};

const parseDeleteEvent = (text) => {
  const result = {
    action: 'delete',
    confidence: 0.8,
    eventTitle: '',
    date: null
  };

  // 提取要删除的事件名称
  const titlePatterns = [
    /(?:删除|移除|取消)(?:事件|提醒|日程)["']?([^"']*?)["']?/,
    /(?:删除|移除|取消)["']?([^"']*?)["']?(?:事件|提醒|日程)/
  ];

  for (const pattern of titlePatterns) {
    const match = text.match(pattern);
    if (match) {
      result.eventTitle = match[1].trim();
      break;
    }
  }

  // 解析日期
  result.date = parseDate(text);

  return result;
};

const parseViewEvent = (text) => {
  const result = {
    action: 'view',
    confidence: 0.8,
    date: new Date(),
    type: 'day' // day, week, month
  };

  // 判断查看类型
  if (text.includes('本周') || text.includes('这周')) {
    result.type = 'week';
  } else if (text.includes('本月') || text.includes('这个月')) {
    result.type = 'month';
  }

  // 解析日期
  result.date = parseDate(text);

  return result;
};

const parseDate = (text) => {
  const today = new Date();
  
  // 特殊日期关键词
  if (text.includes('今天') || text.includes('今日')) {
    return today;
  }
  if (text.includes('明天') || text.includes('明日')) {
    return addDays(today, 1);
  }
  if (text.includes('后天')) {
    return addDays(today, 2);
  }
  if (text.includes('下周')) {
    return addWeeks(today, 1);
  }
  if (text.includes('下个月')) {
    return addMonths(today, 1);
  }

  // 尝试解析具体日期格式
  const datePatterns = [
    /(\d{1,2})月(\d{1,2})日/,
    /(\d{1,2})\/(\d{1,2})/,
    /(\d{4})年(\d{1,2})月(\d{1,2})日/
  ];

  for (const pattern of datePatterns) {
    const match = text.match(pattern);
    if (match) {
      const year = match[3] ? parseInt(match[1]) : today.getFullYear();
      const month = match[3] ? parseInt(match[2]) - 1 : parseInt(match[1]) - 1;
      const day = match[3] ? parseInt(match[3]) : parseInt(match[2]);
      
      const date = new Date(year, month, day);
      if (!isNaN(date.getTime())) {
        return date;
      }
    }
  }

  return today;
};

const parseTime = (text) => {
  const timePatterns = [
    /(\d{1,2}):(\d{2})/,
    /(\d{1,2})点(\d{2})分/,
    /(\d{1,2})点/,
    /(\d{1,2})时/
  ];

  for (const pattern of timePatterns) {
    const match = text.match(pattern);
    if (match) {
      const hour = parseInt(match[1]);
      const minute = match[2] ? parseInt(match[2]) : 0;
      
      if (hour >= 0 && hour <= 23 && minute >= 0 && minute <= 59) {
        return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      }
    }
  }

  return '';
};
