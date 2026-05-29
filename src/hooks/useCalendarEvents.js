import { useState, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

const STORAGE_KEY = 'voice-calendar-events';

// 模拟API调用
const fetchEvents = async () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

const saveEvent = async (event) => {
  const events = await fetchEvents();
  const newEvent = {
    id: Date.now().toString(),
    ...event,
    createdAt: new Date().toISOString()
  };
  const updatedEvents = [...events, newEvent];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEvents));
  return newEvent;
};

const deleteEvent = async (eventId) => {
  const events = await fetchEvents();
  const updatedEvents = events.filter(event => event.id !== eventId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEvents));
  return eventId;
};

export const useCalendarEvents = () => {
  const queryClient = useQueryClient();

  const { data: events = [], isLoading } = useQuery({
    queryKey: ['calendar-events'],
    queryFn: fetchEvents
  });

  const addEventMutation = useMutation({
    mutationFn: saveEvent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['calendar-events'] });
    }
  });

  const deleteEventMutation = useMutation({
    mutationFn: deleteEvent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['calendar-events'] });
    }
  });

  const addEvent = useCallback((event) => {
    addEventMutation.mutate(event);
  }, [addEventMutation]);

  const removeEvent = useCallback((eventId) => {
    deleteEventMutation.mutate(eventId);
  }, [deleteEventMutation]);

  return {
    events,
    isLoading,
    addEvent,
    removeEvent,
    isAddingEvent: addEventMutation.isPending,
    isDeletingEvent: deleteEventMutation.isPending
  };
};
