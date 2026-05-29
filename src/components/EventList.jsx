import React from 'react';
import { format, isToday, isTomorrow, isPast } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { Calendar, Clock, AlertTriangle } from 'lucide-react';
import EventCard from './EventCard';

const EventList = ({ events, selectedDate, onDeleteEvent }) => {
  const filteredEvents = selectedDate 
    ? events.filter(event => {
        const eventDate = new Date(event.date);
        return eventDate.toDateString() === selectedDate.toDateString();
      })
    : events;

  const sortedEvents = filteredEvents.sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateA - dateB;
  });

  const getDateLabel = (date) => {
    const eventDate = new Date(date);
    if (isToday(eventDate)) return '今天';
    if (isTomorrow(eventDate)) return '明天';
    if (isPast(eventDate)) return '已过期';
    return format(eventDate, 'MM月dd日', { locale: zhCN });
  };

  const groupedEvents = sortedEvents.reduce((groups, event) => {
    const dateLabel = getDateLabel(event.date);
    if (!groups[dateLabel]) {
      groups[dateLabel] = [];
    }
    groups[dateLabel].push(event);
    return groups;
  }, {});

  if (sortedEvents.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
        <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500">
          {selectedDate ? '选定日期没有事件' : '暂无事件，开始语音添加吧！'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800">
          {selectedDate 
            ? `${format(selectedDate, 'MM月dd日', { locale: zhCN })} 的事件`
            : '所有事件'
          }
        </h2>
        <span className="text-sm text-gray-500">
          共 {sortedEvents.length} 个事件
        </span>
      </div>

      {Object.entries(groupedEvents).map(([dateLabel, dayEvents]) => (
        <div key={dateLabel} className="space-y-3">
          <div className="flex items-center">
            <h3 className="text-lg font-medium text-gray-700">{dateLabel}</h3>
            {dateLabel === '已过期' && (
              <AlertTriangle className="w-4 h-4 text-red-500 ml-2" />
            )}
          </div>
          <div className="grid gap-3">
            {dayEvents.map(event => (
              <EventCard
                key={event.id}
                event={event}
                onDelete={onDeleteEvent}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default EventList;
