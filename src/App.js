import React, { useState } from "react";

function App() {
  const courses = ["React", "Node", "JavaScript", "Python"];

  const [search, setSearch] = useState("");

  const filteredCourses = courses.filter((course) =>
    course.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Course Search System</h1>

      <input
        type="text"
        placeholder="Search course"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredCourses.map((course) => (
        <p key={course}>{course}</p>
      ))}
    </div>
  );
}

export default App;