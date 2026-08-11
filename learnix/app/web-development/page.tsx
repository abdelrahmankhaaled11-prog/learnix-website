export default function WebDevelopmentCourse() {
  return (
    <main className="course-details">

      <div className="course-details-image">
        <img
          src="/courses/web-development.jpg.png"
          alt="Web Development Course"
        />
      </div>

      <div className="course-details-content">
        <p className="section-label">LEARNIX COURSE 01</p>

        <h1>Web Development</h1>

        <p className="course-description">
          Learn how to build modern websites and understand the
          fundamentals of web development.
        </p>

        <div className="course-info">
          <div>
            <strong>Level</strong>
            <span>Beginner</span>
          </div>

          <div>
            <strong>Learning</strong>
            <span>Practical</span>
          </div>

          <div>
            <strong>Projects</strong>
            <span>Hands-on</span>
          </div>
        </div>

        <button className="start-course-button">
          Start Learning
        </button>
      </div>

    </main>
  );
}