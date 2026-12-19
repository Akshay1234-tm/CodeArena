
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [problems, setProblems] = useState([]);
  const [activePage, setActivePage] = useState("Dashboard");
  const [searchTerm, setSearchTerm] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [platformFilter, setPlatformFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingProblem, setEditingProblem] = useState(null);

  // Edit form state
  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    platform: "LeetCode",
    difficulty: "Easy",
    topic: "",
    problemUrl: "",
    status: "To Do"
  });

  // Add problem form state
  const [newProblem, setNewProblem] = useState({
    title: "",
    description: "",
    platform: "LeetCode",
    difficulty: "Easy",
    topic: "",
    problemUrl: "",
    status: "To Do"
  });

  // Fetch problems from backend
  useEffect(() => {
    const fetchProblems = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/problems"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch problems");
        }

        const result = await response.json();
        setProblems(result.data);

      } catch (err) {
        setError(err.message);

      } finally {
        setLoading(false);
      }
    };

    fetchProblems();
  }, []);

  // Calculate dashboard statistics
  const displayedProblems = problems
  .filter((problem) =>
    activePage === "Bookmarks"
      ? problem.isBookmarked
      : true
  )
  .filter((problem) => {
    const search = searchTerm.toLowerCase();

    return (
      problem.title.toLowerCase().includes(search) ||
      problem.topic.toLowerCase().includes(search) ||
      problem.platform.toLowerCase().includes(search)
    );
  })
  .filter((problem) =>
    difficultyFilter === "All"
      ? true
      : problem.difficulty === difficultyFilter
  )
  .filter((problem) =>
    statusFilter === "All"
      ? true
      : problem.status === statusFilter
  )
  .filter((problem) =>
    platformFilter === "All"
      ? true
      : problem.platform === platformFilter
  );
  const totalProblems = problems.length;

  const solvedCount = problems.filter(
    (problem) => problem.status === "Solved"
  ).length;

  const attemptedCount = problems.filter(
    (problem) => problem.status === "Attempted"
  ).length;

  const todoCount = problems.filter(
    (problem) => problem.status === "To Do"
  ).length;

  // Handle changes in Add Problem form
  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setNewProblem((previousProblem) => ({
      ...previousProblem,
      [name]: value
    }));
  };

  // Load existing problem details into Edit form
  const handleEditClick = (problem) => {
    setEditingProblem(problem);

    setEditForm({
      title: problem.title,
      description: problem.description || "",
      platform: problem.platform,
      difficulty: problem.difficulty,
      topic: problem.topic,
      problemUrl: problem.problemUrl || "",
      status: problem.status
    });

    setShowForm(false);
    setError("");
  };

  // Handle changes in Edit form
  const handleEditInputChange = (event) => {
    const { name, value } = event.target;

    setEditForm((previousForm) => ({
      ...previousForm,
      [name]: value
    }));
  };

  // Submit updated problem details
  const handleEditSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch(
        `http://localhost:5000/api/problems/${editingProblem._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(editForm)
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Failed to update problem"
        );
      }

      // Replace the old problem with updated data
      setProblems((previousProblems) =>
        previousProblems.map((problem) =>
          problem._id === editingProblem._id
            ? result.data
            : problem
        )
      );

      setEditingProblem(null);
      setError("");

    } catch (err) {
      setError(err.message);
    }
  };


// Delete a problem
const handleDelete = async (id) => {
  if (!window.confirm("Are you sure you want to delete this problem?")) {
    return;
  }

  try {
    const response = await fetch(
      `http://localhost:5000/api/problems/${id}`,
      {
        method: "DELETE"
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || "Failed to delete problem"
      );
    }

    // Remove deleted problem from dashboard
    setProblems((previousProblems) =>
      previousProblems.filter(
        (problem) => problem._id !== id
      )
    );

    setError("");

  } catch (err) {
    setError(err.message);
  }
};


const handleBookmark = async (problem) => {
  try {
    const response = await fetch(
      `http://localhost:5000/api/problems/${problem._id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          isBookmarked: !problem.isBookmarked
        })
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || "Failed to update bookmark"
      );
    }

    setProblems((previousProblems) =>
      previousProblems.map((item) =>
        item._id === problem._id
          ? result.data
          : item
      )
    );

    setError("");

  } catch (err) {
    setError(err.message);
  }
};


  // Submit a new problem
  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/problems",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(newProblem)
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Failed to add problem"
        );
      }

      // Add saved problem to dashboard
      setProblems((previousProblems) => [
        result.data,
        ...previousProblems
      ]);

      // Reset the Add Problem form
      setNewProblem({
        title: "",
        description: "",
        platform: "LeetCode",
        difficulty: "Easy",
        topic: "",
        problemUrl: "",
        status: "To Do"
      });

      setShowForm(false);
      setError("");

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">
          CodeArena<span>.</span>
        </h2>

        <p className="menu-heading">MENU</p>
        
        <nav>
          <a
            className={`nav-link ${activePage === "Dashboard" ? "active" : ""}`}
            href="#"
            onClick={() => setActivePage("Dashboard")}
          >
            Dashboard
          </a>

          <a
            className={`nav-link ${activePage === "All Problems" ? "active" : ""}`}
            href="#"
            onClick={() => setActivePage("All Problems")}
          >
            All Problems
          </a>

          <a
            className={`nav-link ${activePage === "Bookmarks" ? "active" : ""}`}
            href="#"
            onClick={() => setActivePage("Bookmarks")}
          >
            Bookmarks
          </a>
        </nav>

        <div className="sidebar-footer">
          <p>CodeArena</p>
          <small>Build consistency. Keep coding.</small>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <p className="breadcrumb">
              Workspace / Dashboard
            </p>
            <h2>Dashboard</h2>
          </div>

          <div className="profile">
            <div className="avatar">A</div>
            <span>My Workspace</span>
          </div>
        </header>

        {/* Welcome section */}
        <section className="welcome-section">
          <div>
            <p className="eyebrow">YOUR CODING JOURNEY</p>
            <h1>Welcome to CodeArena</h1>
            <p>
              Track your practice, monitor your progress,
              and become a better problem solver.
            </p>
          </div>
        </section>

        {/* Statistics */}
        <section className="stats-grid">

          <div className="stat-card">
            <p>Total Problems</p>
            <h2>{totalProblems}</h2>
            <span>Problems tracked</span>
          </div>

          <div className="stat-card">
            <p>Solved</p>
            <h2>{solvedCount}</h2>
            <span>Successfully completed</span>
          </div>

          <div className="stat-card">
            <p>Attempted</p>
            <h2>{attemptedCount}</h2>
            <span>Currently practising</span>
          </div>

          <div className="stat-card">
            <p>To Do</p>
            <h2>{todoCount}</h2>
            <span>Waiting to be solved</span>
          </div>

        </section>

        {/* Problems section */}
        <section className="problems-section">

          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder="Search by problem, topic or platform..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>
         
          <div className="filters-container">

            <select
              value={difficultyFilter}
              onChange={(event) =>
                setDifficultyFilter(event.target.value)
              }
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>

            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value)
              }
            >
              <option value="All">All Statuses</option>
              <option value="To Do">To Do</option>
              <option value="Attempted">Attempted</option>
              <option value="Solved">Solved</option>
            </select>

            <select
              value={platformFilter}
              onChange={(event) =>
                setPlatformFilter(event.target.value)
              }
            >
              <option value="All">All Platforms</option>
              <option value="LeetCode">LeetCode</option>
              <option value="HackerRank">HackerRank</option>
              <option value="CodeChef">CodeChef</option>
              <option value="Codeforces">Codeforces</option>
              <option value="GeeksforGeeks">GeeksforGeeks</option>
              <option value="Other">Other</option>
            </select>

            <button
              className="clear-filters-button"
              onClick={() => {
                setSearchTerm("");
                setDifficultyFilter("All");
                setStatusFilter("All");
                setPlatformFilter("All");
              }}
            >
              Clear Filters
            </button>

          </div>


          <div className="section-header">           
            <div>
              <h2>
                {activePage === "Bookmarks"
                  ? "Bookmarked Problems"
                  : activePage === "All Problems"
                  ? "All Coding Problems"
                  : "Your Problems"}
              </h2>

              <p>
                {activePage === "Bookmarks"
                  ? "Your saved coding problems, all in one place."
                  : activePage === "All Problems"
                  ? "Browse and manage all your coding problems."
                  : "Manage and track your coding practice."}
              </p>
            </div>

            <button
              className="add-button"
              onClick={() => {
                setShowForm(!showForm);
                setEditingProblem(null);
                setError("");
              }}
            >
              + Add Problem
            </button>
          </div>

          {/* Add Problem form */}
          {showForm && (
            <form
              className="problem-form"
              onSubmit={handleSubmit}
            >

              <h3>Add a Coding Problem</h3>

              <div className="form-grid">

                <div className="form-group">
                  <label>Problem Title *</label>
                  <input
                    type="text"
                    name="title"
                    placeholder="e.g. Two Sum"
                    value={newProblem.title}
                    onChange={handleInputChange}
                    required
                    minLength={3}
                  />
                </div>

                <div className="form-group">
                  <label>Platform</label>
                  <select
                    name="platform"
                    value={newProblem.platform}
                    onChange={handleInputChange}
                  >
                    <option>LeetCode</option>
                    <option>HackerRank</option>
                    <option>CodeChef</option>
                    <option>Codeforces</option>
                    <option>GeeksforGeeks</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Difficulty *</label>
                  <select
                    name="difficulty"
                    value={newProblem.difficulty}
                    onChange={handleInputChange}
                  >
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Topic *</label>
                  <input
                    type="text"
                    name="topic"
                    placeholder="e.g. Arrays"
                    value={newProblem.topic}
                    onChange={handleInputChange}
                    required
                    minLength={2}
                  />
                </div>

                <div className="form-group">
                  <label>Problem URL</label>
                  <input
                    type="url"
                    name="problemUrl"
                    placeholder="https://..."
                    value={newProblem.problemUrl}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label>Status</label>
                  <select
                    name="status"
                    value={newProblem.status}
                    onChange={handleInputChange}
                  >
                    <option>To Do</option>
                    <option>Attempted</option>
                    <option>Solved</option>
                  </select>
                </div>

              </div>

              <div className="form-group description-group">
                <label>Description</label>
                <textarea
                  name="description"
                  placeholder="Enter problem description..."
                  value={newProblem.description}
                  onChange={handleInputChange}
                  rows="3"
                />
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="add-button"
                >
                  Save Problem
                </button>
              </div>

            </form>
          )}

          
{/* Edit Problem form */}
{editingProblem && (
  <form
    className="problem-form"
    onSubmit={handleEditSubmit}
  >
    <h3>Edit Coding Problem</h3>

    <div className="form-grid">

      <div className="form-group">
        <label>Problem Title *</label>
        <input
          type="text"
          name="title"
          value={editForm.title}
          onChange={handleEditInputChange}
          required
          minLength={3}
        />
      </div>

      <div className="form-group">
        <label>Platform</label>
        <select
          name="platform"
          value={editForm.platform}
          onChange={handleEditInputChange}
        >
          <option>LeetCode</option>
          <option>HackerRank</option>
          <option>CodeChef</option>
          <option>Codeforces</option>
          <option>GeeksforGeeks</option>
          <option>Other</option>
        </select>
      </div>

      <div className="form-group">
        <label>Difficulty *</label>
        <select
          name="difficulty"
          value={editForm.difficulty}
          onChange={handleEditInputChange}
        >
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>
      </div>

      <div className="form-group">
        <label>Topic *</label>
        <input
          type="text"
          name="topic"
          value={editForm.topic}
          onChange={handleEditInputChange}
          required
          minLength={2}
        />
      </div>

      <div className="form-group">
        <label>Problem URL</label>
        <input
          type="url"
          name="problemUrl"
          value={editForm.problemUrl}
          onChange={handleEditInputChange}
        />
      </div>

      <div className="form-group">
        <label>Status</label>
        <select
          name="status"
          value={editForm.status}
          onChange={handleEditInputChange}
        >
          <option>To Do</option>
          <option>Attempted</option>
          <option>Solved</option>
        </select>
      </div>

    </div>

    <div className="form-group description-group">
      <label>Description</label>
      <textarea
        name="description"
        value={editForm.description}
        onChange={handleEditInputChange}
        rows="3"
      />
    </div>

    <div className="form-actions">

      <button
        type="button"
        className="cancel-button"
        onClick={() => setEditingProblem(null)}
      >
        Cancel
      </button>

      <button
        type="submit"
        className="add-button"
      >
        Save Changes
      </button>

    </div>

  </form>
)}

          {/* Loading, error and problem list */}
          {loading ? (
            <div className="empty-state">
              <h3>Loading problems...</h3>
              <p>Please wait while we fetch your data.</p>
            </div>

          ) : error ? (
            <div className="empty-state">
              <h3>Something went wrong</h3>
              <p>{error}</p>
            </div>

          ) : displayedProblems.length === 0 ? (
            <div className="empty-state">
              <h3>No problems yet</h3>
              <p>
                Your coding journey starts here.
                Add your first problem to get started.
              </p>
            </div>

          ) : (
            <div className="problem-list">

              {displayedProblems.map((problem) => (
                <div
                  className="problem-card"
                  key={problem._id}
                >

                  <div className="problem-info">
                    <h3>{problem.title}</h3>
                    <p>
                      {problem.platform} · {problem.topic}
                    </p>
                  </div>

                  
                  <div className="problem-details">
                    <span
                      className={`difficulty ${problem.difficulty.toLowerCase()}`}
                    >
                      {problem.difficulty}
                    </span>

                    <span
                      className={`status ${problem.status.toLowerCase().replace(" ", "-")}`}
                    >
                      {problem.status}
                    </span>

                    <button
                      className="bookmark-button"
                      onClick={() => handleBookmark(problem)}
                      title={
                        problem.isBookmarked
                          ? "Remove bookmark"
                          : "Add bookmark"
                      }
                    >
                      {problem.isBookmarked ? "★ Bookmarked" : "☆ Bookmark"}
                    </button>

                    <button
                      className="edit-button"
                      onClick={() => handleEditClick(problem)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete-button"
                      onClick={() => handleDelete(problem._id)}
                    >
                      Delete
                    </button>

                  </div>


                </div>
              ))}

            </div>
          )}

        </section>

      </main>
    </div>
  );
}

export default App;
