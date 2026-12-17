import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import api from "../lib/axios";
import { Zap } from "lucide-react";

const TrendingSubjects = () => {
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const res = await api.get("/stats/trending-today");
        setSubjects(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Failed to load trending:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTrending();
  }, []);

  const handleTrendClick = (item) => {
    if (!item?.subjectId) return;

    localStorage.setItem(
      "selectedSubject",
      JSON.stringify({
        id: item.subjectId,
        name: item.rawName || item.subjectName,
      })
    );

    if (item.branch) {
      localStorage.setItem("selectedBranch", item.branch);
    }
    if (item.sem) {
      localStorage.setItem("selectedSemester", String(item.sem));
      localStorage.setItem("sem", String(item.sem));
    }

    api
      .post("/stats/subject-click", {
        subjectId: item.subjectId,
        title: item.subjectName,
        rawName: item.rawName,
        branch: item.branch,
        sem: item.sem,
      })
      .catch(() => {});

    navigate(`/material/${item.subjectId}`);
  };

  return (
    <div className="trending-box">
      <div className="trending-title">
        <Zap /> <span>Trending Today</span>
      </div>

      {loading ? (
        <div className="trend-placeholder">Loading...</div>
      ) : subjects.length === 0 ? (
        <div className="trend-placeholder">
          No one's trending yet
        </div>
      ) : (
        <div className="trending-list">
          {subjects.map((item) => (
            <button
              type="button"
              key={item.subjectId || item.subjectName}
              className="trend-item"
              onClick={() => handleTrendClick(item)}
            >
              {item.subjectName}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default TrendingSubjects;
