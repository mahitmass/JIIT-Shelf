import { useEffect, useState } from "react";
import BranchSemForm from "../components/BranchSemForm";
import TrendingSubjects from "../components/TrendingSubjects";
import ExamCountdown from "../components/ExamCountdown";
import HolidayBanner from "../components/HolidayBanner";
import Footer from "../components/Footer";
import { Download } from "lucide-react";
import calendarData from "../data/calendar.json";
import api from "../lib/axios.js";
import {
  ACADEMIC_CALENDAR_FOLDER_ID,
  FALLBACK_ACADEMIC_CALENDAR_URL,
} from "../data/data.js";

function getNextExam() {
  const now = new Date();
  
  // Find the first exam that is in the future
  for (const exam of calendarData.exams) {
    if (new Date(exam.date) > now) {
      return exam;
    }
  }
  
  // Fallback if all exams have passed
  return {
    title: "Summer Break",
    date: calendarData.exams[calendarData.exams.length - 1].date
  };
}

function findAcademicCalendarFile(items) {
  if (!Array.isArray(items)) return null;
  const files = items.filter((item) => item?.type === "file" && item?.id);
  const namedMatch = files.find((file) =>
    /calendar|calender|academic/i.test(file.name || "")
  );
  if (namedMatch) return namedMatch;

  return (
    files.find(
      (file) =>
        file.mimeType === "application/pdf" ||
        file.name?.toLowerCase().endsWith(".pdf")
    ) || null
  );
}

const HomePage = () => {
  const nextExam = getNextExam();
  const [acUrl, setAcUrl] = useState(FALLBACK_ACADEMIC_CALENDAR_URL);

  useEffect(() => {
    if (!ACADEMIC_CALENDAR_FOLDER_ID) return;

    let cancelled = false;
    const fetchAcademicCalendar = async () => {
      try {
        const res = await api.get(`/drive/${ACADEMIC_CALENDAR_FOLDER_ID}`);
        if (cancelled) return;

        const calendarFile = findAcademicCalendarFile(res.data);
        if (calendarFile) {
          setAcUrl(
            `https://drive.google.com/file/d/${calendarFile.id}/view?usp=drive_link`
          );
        } else {
          setAcUrl(FALLBACK_ACADEMIC_CALENDAR_URL);
        }
      } catch {
        if (!cancelled) {
          setAcUrl(FALLBACK_ACADEMIC_CALENDAR_URL);
        }
      }
    };

    fetchAcademicCalendar();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <section id="hero">
        <HolidayBanner />
        
        <div id="hero-1">
          <h1 className="heading">
            All your JIIT study material,
            <br />
            One <span className="to-accent">Shelf.</span>
          </h1>
          <p id="small-para">
            Tired of hunting through Classrooms and Drive folders? Find all your
            resources — organized, accessible, and in one place.
          </p>
        </div>

        <div id="hero-2">
          <BranchSemForm mode="navigate" />
          <TrendingSubjects />
        </div>

        <div id="hero-3">
          <ExamCountdown targetDate={nextExam.date} title={nextExam.title} />
          <a
            href={acUrl}
            target="_blank"
            title="Download"
            id="ac"
            rel="noopener noreferrer"
          >
            <Download className="ac-icon" />
            Academic Calendar
          </a>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default HomePage;
