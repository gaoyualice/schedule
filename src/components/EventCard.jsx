import React from 'react';
import { Calendar, Clock, Trash2, Edit } from 'lucide-react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

const EventCard = ({ event, onDelete }) => {
  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return format(date, 'MM月dd日 EEEE', { locale: zhCN });
    } catch {
      return '日期无效';
    }
  };

  const formatTime = (time) => {
    return time || '全天';
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-semibold text-gray-800 flex-1">
          {event.title}
        </h3>
        <button
          onClick={() => onDelete(event.id)}
          className="text-red-500 hover:text-red-700 p-1 rounded-full hover:bg-red-50 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      
      <div className="space-y-2">
        <div className="flex items-center text-gray-600">
          <Calendar className="w-4 h-4 mr-2" />
          <span className="text-sm">{formatDate(event.date)}</span>
        </div>
        
        {event.time && (
          <div className="flex items-center text-gray-600">
            <Clock className="w-4 h-4 mr-2" />
            <span className="text-sm">{formatTime(event.time)}</span>
          </div>
        )}
        
        {event.description && (
          <p className="text-gray-600 text-sm mt-2">{event.description}</p>
        )}
      </div>
    </div>
  );
};

export default EventCard;
