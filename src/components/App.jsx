import React, { useState } from "react";

const App = () => {
  const [studentName, setstudentName] = useState("");
  const [studentList, setstudentList] = useState([]);
  const [editMood, seteditMood] = useState(false);
  const [editAbleMood, seteditAbleMood] = useState(null);

  const handleChange = (e) => {
    setstudentName(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setstudentName("");

    if (studentName.trim() === "") {
      return alert("Enter a valied name");
    }

    editMood ? handleUpdateName() : handleAddStudent();
  };

  const handleAddStudent = () => {
    const insertStudent = {
      id: Date.now() + "",
      name: studentName,
      present: false,
    };
    setstudentList([...studentList, insertStudent]);
  };

  const handleDelet = (listId) => {
    const controlDelete = studentList.filter((item) => listId !== item.id);
    setstudentList(controlDelete);
  };

  const handleEdit = (list) => {
    seteditMood(true);
    seteditAbleMood(list);
    setstudentName(list.name);
  };

  const handleUpdateName = () => {
    const updatedName = studentList.map((student) => {
      if (student.id === editAbleMood.id) {
        return { ...student, name: studentName };
      }
      return student;
    });
    setstudentList(updatedName);
    seteditMood(false);
    setstudentName("");
  };

  const handleTogglePresent = (id) => {
    const updatedList = studentList.map((student) => {
      if (student.id === id) {
        return { ...student, present: !student.present };
      }
      return student;
    });
    setstudentList(updatedList);
  };

  return (
    <div className="Container">
      <div className="Input-box">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter student name"
            value={studentName}
            onChange={handleChange}
          />

          <button type="submit">
            {editMood ? "Update Student" : "Add Student"}
          </button>
        </form>
      </div>
      <div className="student-list">
        <h2>All-students</h2>
        <ul>
          {studentList.map((list) => (
            <li key={list.id}>
              <input
                type="checkbox"
                checked={list.present}
                onChange={() => handleTogglePresent(list.id)}
              />
              <span>{list.name}</span>
              <button className="Edit-button" onClick={() => handleEdit(list)}>
                Edit
              </button>
              <button
                className="Delete-button"
                onClick={() => handleDelet(list.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
export default App;
