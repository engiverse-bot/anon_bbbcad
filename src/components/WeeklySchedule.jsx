import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Users, BookOpen, FlaskConical, X, Plus } from 'lucide-react';
import AttendanceModal from './AttendanceModal';

const WeeklySchedule = () => {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [selectedClass, setSelectedClass] = useState(null);
  const [showAttendanceModal, setShowAttendanceModal] = useState(false);
  const [showAddClassModal, setShowAddClassModal] = useState(false);
  const [schedule, setSchedule] = useState({
    Monday: [
      {
        id: 1,
        type: 'lecture',
        title: 'Data Structures',
        class: 'CS-301',
        time: '09:00 - 10:30',
        location: 'Room A-101',
        students: 45
      },
      {
        id: 2,
        type: 'lab',
        title: 'Programming Lab',
        class: 'CS-201',
        time: '14:00 - 17:00',
        location: 'Lab B-205',
        students: 30
      }
    ],
    Tuesday: [
      {
        id: 3,
        type: 'lecture',
        title: 'Database Systems',
        class: 'CS-401',
        time: '10:00 - 11:30',
        location: 'Room C-102',
        students: 38
      }
    ],
    Wednesday: [
      {
        id: 4,
        type: 'lecture',
        title: 'Data Structures',
        class: 'CS-301',
        time: '09:00 - 10:30',
        location: 'Room A-101',
        students: 45
      },
      {
        id: 5,
        type: 'lab',
        title: 'Database Lab',
        class: 'CS-401',
        time: '15:00 - 17:00',
        location: 'Lab B-201',
        students: 25
      }
    ],
    Thursday: [
      {
        id: 6,
        type: 'lecture',
        title: 'Algorithm Analysis',
        class: 'CS-501',
        time: '11:00 - 12:30',
        location: 'Room D-103',
        students: 32
      }
    ],
    Friday: [
      {
        id: 7,
        type: 'lecture',
        title: 'Data Structures',
        class: 'CS-301',
        time: '09:00 - 10:30',
        location: 'Room A-101',
        students: 45
      }
    ],
    Saturday: [],
    Sunday: []
  });

  const [newClass, setNewClass] = useState({
    title: '',
    class: '',
    type: 'lecture',
    startTime: '',
    endTime: '',
    location: '',
    students: '',
    day: 'Monday'
  });

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const handleClassClick = (classItem) => {
    setSelectedClass(classItem);
    setShowAttendanceModal(true);
  };

  const closeAttendanceModal = () => {
    setShowAttendanceModal(false);
    setSelectedClass(null);
  };

  const handleAddClass = () => {
    setShowAddClassModal(true);
  };

  const closeAddClassModal = () => {
    setShowAddClassModal(false);
    setNewClass({
      title: '',
      class: '',
      type: 'lecture',
      startTime: '',
      endTime: '',
      location: '',
      students: '',
      day: 'Monday'
    });
  };

  const handleNewClassChange = (e) => {
    setNewClass({
      ...newClass,
      [e.target.name]: e.target.value
    });
  };

  const submitNewClass = (e) => {
    e.preventDefault();
    
    // Validation
    if (!newClass.title || !newClass.class || !newClass.startTime || !newClass.endTime || !newClass.location || !newClass.students) {
      alert('Please fill in all fields');
      return;
    }

    // Create new class object
    const classToAdd = {
      id: Date.now(), // Simple ID generation
      type: newClass.type,
      title: newClass.title,
      class: newClass.class,
      time: `${newClass.startTime} - ${newClass.endTime}`,
      location: newClass.location,
      students: parseInt(newClass.students)
    };

    // Add to schedule
    setSchedule(prevSchedule => ({
      ...prevSchedule,
      [newClass.day]: [...prevSchedule[newClass.day], classToAdd].sort((a, b) => {
        // Sort by start time
        return a.time.split(' - ')[0].localeCompare(b.time.split(' - ')[0]);
      })
    }));

    // Close modal and reset form
    closeAddClassModal();
    
    // Switch to the day where the class was added
    setSelectedDay(newClass.day);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Calendar className="w-6 h-6 text-purple-600" />
          <h2 className="text-2xl font-bold text-gray-800">Weekly Schedule</h2>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-gray-600 text-sm">
            Week of March 18-24, 2024
          </div>
          <button
            onClick={handleAddClass}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors duration-200"
          >
            <Plus className="w-4 h-4" />
            <span>Schedule Class</span>
          </button>
        </div>
      </div>

      {/* Day Selector */}
      <div className="flex space-x-2 mb-6 overflow-x-auto">
        {days.map((day) => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap font-medium transition-all duration-200 ${
              selectedDay === day
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Schedule Items */}
      <div className="space-y-4">
        {schedule[selectedDay].length > 0 ? (
          schedule[selectedDay].map((item) => (
            <div
              key={item.id}
              onClick={() => handleClassClick(item)}
              className="bg-gray-50 rounded-xl p-4 border border-gray-200 hover:bg-gray-100 transition-all duration-200 cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  {item.type === 'lecture' ? (
                    <BookOpen className="w-5 h-5 text-blue-600" />
                  ) : (
                    <FlaskConical className="w-5 h-5 text-green-600" />
                  )}
                  <div>
                    <h3 className="text-gray-800 font-semibold text-lg">{item.title}</h3>
                    <p className="text-gray-600">{item.class}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  item.type === 'lecture' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'bg-green-100 text-green-700'
                }`}>
                  {item.type}
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>{item.time}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>{item.location}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4" />
                  <span>{item.students} students</span>
                </div>
              </div>
              
              <div className="mt-3 text-sm text-purple-600 font-medium">
                Click to mark attendance →
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600 text-lg">No classes scheduled for {selectedDay}</p>
            <button
              onClick={handleAddClass}
              className="mt-4 text-purple-600 hover:text-purple-700 font-medium"
            >
              Schedule your first class
            </button>
          </div>
        )}
      </div>

      {/* Add Class Modal */}
      {showAddClassModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800">Schedule New Class</h3>
              <button
                onClick={closeAddClassModal}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={submitNewClass} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Class Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={newClass.title}
                  onChange={handleNewClassChange}
                  placeholder="e.g., Data Structures"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Class Code
                </label>
                <input
                  type="text"
                  name="class"
                  value={newClass.class}
                  onChange={handleNewClassChange}
                  placeholder="e.g., CS-301"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Class Type
                </label>
                <select
                  name="type"
                  value={newClass.type}
                  onChange={handleNewClassChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="lecture">Lecture</option>
                  <option value="lab">Lab</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Day
                </label>
                <select
                  name="day"
                  value={newClass.day}
                  onChange={handleNewClassChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  {days.map(day => (
                    <option key={day} value={day}>{day}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Time
                  </label>
                  <input
                    type="time"
                    name="startTime"
                    value={newClass.startTime}
                    onChange={handleNewClassChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Time
                  </label>
                  <input
                    type="time"
                    name="endTime"
                    value={newClass.endTime}
                    onChange={handleNewClassChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={newClass.location}
                  onChange={handleNewClassChange}
                  placeholder="e.g., Room A-101"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Students
                </label>
                <input
                  type="number"
                  name="students"
                  value={newClass.students}
                  onChange={handleNewClassChange}
                  placeholder="e.g., 30"
                  min="1"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={closeAddClassModal}
                  className="flex-1 px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Schedule Class
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Attendance Modal */}
      {showAttendanceModal && selectedClass && (
        <AttendanceModal 
          classData={selectedClass}
          onClose={closeAttendanceModal}
        />
      )}
    </div>
  );
};

export default WeeklySchedule;