import { useState, useEffect } from "react";
import { type Subject, defaultSubjects } from "@shared/schema";
import { nanoid } from "nanoid";

// Local Storage Key
const STORAGE_KEY = "attendance_tracker_data_v1";

export function useAttendance() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize data
  useEffect(() => {
    const loadData = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          setSubjects(JSON.parse(stored));
        } else {
          // Initialize with defaults if empty
          const initialData: Subject[] = defaultSubjects.map((name: string) => ({
            id: nanoid(),
            name,
            presents: 0,
            absents: 0,
          }));
          setSubjects(initialData);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
        }
      } catch (error) {
        console.error("Failed to load attendance data", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  // Persist changes
  useEffect(() => {
    if (!isLoading && subjects.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(subjects));
    }
  }, [subjects, isLoading]);

  const markPresent = (id: string) => {
    setSubjects((prev) =>
      prev.map((sub) =>
        sub.id === id ? { ...sub, presents: sub.presents + 1 } : sub
      )
    );
  };

  const markAbsent = (id: string) => {
    setSubjects((prev) =>
      prev.map((sub) =>
        sub.id === id ? { ...sub, absents: sub.absents + 1 } : sub
      )
    );
  };

  const resetSubject = (id: string) => {
    setSubjects((prev) =>
      prev.map((sub) =>
        sub.id === id ? { ...sub, presents: 0, absents: 0 } : sub
      )
    );
  };
  
  const resetAll = () => {
    if (window.confirm("Are you sure you want to reset all attendance data? This cannot be undone.")) {
       setSubjects((prev) =>
        prev.map((sub) => ({ ...sub, presents: 0, absents: 0 }))
      );
    }
  };

  const getPercentage = (presents: number, absents: number) => {
    const total = presents + absents;
    if (total === 0) return 100; // Default to 100% if no classes
    return Math.round((presents / total) * 100);
  };

  const getTotalStats = () => {
    const totalPresents = subjects.reduce((acc, curr) => acc + curr.presents, 0);
    const totalAbsents = subjects.reduce((acc, curr) => acc + curr.absents, 0);
    const totalClasses = totalPresents + totalAbsents;
    const totalPercentage = totalClasses === 0 ? 100 : Math.round((totalPresents / totalClasses) * 100);
    
    return {
      totalPresents,
      totalAbsents,
      totalClasses,
      totalPercentage
    };
  };

  const addSubject = (name: string) => {
    const newSubject: Subject = {
      id: nanoid(),
      name,
      presents: 0,
      absents: 0,
    };
    setSubjects((prev) => [...prev, newSubject]);
  };

  const removeSubject = (id: string) => {
    setSubjects((prev) => prev.filter((sub) => sub.id !== id));
  };

  const updateSubject = (id: string, name: string) => {
    setSubjects((prev) =>
      prev.map((sub) => (sub.id === id ? { ...sub, name } : sub))
    );
  };

  return {
    subjects,
    isLoading,
    markPresent,
    markAbsent,
    resetSubject,
    resetAll,
    addSubject,
    removeSubject,
    updateSubject,
    getPercentage,
    stats: getTotalStats(),
  };
}
