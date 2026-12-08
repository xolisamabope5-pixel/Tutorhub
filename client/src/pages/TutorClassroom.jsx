import "../styles/classroom-shell.css";
import API_URL from "../api.js";
import LiveLessonRoom from "../components/LiveLessonRoom.jsx";

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";

function TutorClassroom() {

    const tutorAuthHeaders = (json = false) => {
        let token = "";
        try { token = JSON.parse(localStorage.getItem("tutor") || "null")?.token || ""; } catch { /* no tutor session */ }
        return { ...(json ? { "Content-Type": "application/json" } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) };
    };

    const [embeddedView, setEmbeddedView] = useState(null);

    const { id } = useParams();
    const navigate = useNavigate();
    const tutorSession = (() => {
        try { return JSON.parse(localStorage.getItem("tutor") || "null"); }
        catch { return null; }
    })();
    const workspaceHomePath = tutorSession?.role === "owner" ? "/owner-dashboard" : "/tutor-dashboard";
    const openAssignmentSubmissions = (item) => {
        const isDocument = documentAssignments.some(doc => String(doc._id) === String(item._id));
        navigate(`${isDocument ? "/tutor-document-submissions" : "/tutor-submissions"}/${item._id}`);
    };

    // ==============================
    // CLASSROOM
    // ==============================

    const [classroom, setClassroom] = useState(null);

    // ==============================
    // TABS
    // ==============================

    const [activeTab, setActiveTab] = useState(
        new URLSearchParams(window.location.search).get("tab") || "stream"
    );

    // ==============================
    // LESSON VIEW
    // ==============================

    const [lessonView, setLessonView] = useState("live");

    // ==============================
    // ASSIGNMENTS
    // ==============================

    const [assignments, setAssignments] = useState([]);

    // ==============================
    // LESSONS
    // ==============================

    const [lessons, setLessons] = useState([]);

    // ==============================
    // FORMS
    // ==============================

    const [showLessonForm, setShowLessonForm] = useState(false);
    const [showAnnouncementForm, setShowAnnouncementForm] = useState(false);
    const [showMaterialForm, setShowMaterialForm] = useState(false);
    const [showAssignmentForm, setShowAssignmentForm] = useState(false);
    const [showDocumentAssignmentForm, setShowDocumentAssignmentForm] =
    useState(false);
    // ==============================
    // CURRENT TIME
    // ==============================

    const [, setCurrentTime] = useState(new Date());

    // ==============================
    // LESSON
    // ==============================

    const [lesson, setLesson] = useState({
        title: "",
        description: "",
        date: "",
        time: "",
        duration: 60
    });

    // ==============================
    // ANNOUNCEMENT
    // ==============================

    const [announcement, setAnnouncement] = useState({
        title: "",
        message: ""
    });

    // ==============================
    // MATERIAL
    // ==============================

    const [material, setMaterial] = useState({
        title: "",
        description: "",
        file: null
    });

    // ==============================
    // ASSIGNMENT
    // ==============================

    const [assignment, setAssignment] = useState({
        title: "",
        description: "",
        dueDate: "",
        totalMarks: "",
        questions: [
            {
                questionText: "",
                marks: ""
            }
        ]
    });
    const [documentAssignment, setDocumentAssignment] = useState({
    title: "",
    description: "",
    totalMarks: "",
    dueDate: "",
    document: null
});
    // ==============================
// DOCUMENT ASSIGNMENTS
// ==============================

    const [documentAssignments, setDocumentAssignments] =
    useState([]);
    const [classReports, setClassReports] = useState(null);
    const [reportsLoading, setReportsLoading] = useState(false);
    const [reportsError, setReportsError] = useState("");
    // ==============================
    // LOAD DATA
    // ==============================

    useEffect(() => {

        fetchClassroom();
        fetchAssignments();
        fetchDocumentAssignments();
        fetchLessons();

    }, [id]);

    useEffect(() => {
        if (activeTab === "reports") fetchClassReports();
    }, [activeTab, id]);

    // ==============================
    // LIVE CLOCK
    // ==============================

    useEffect(() => {

        const timer = setInterval(() => {

            setCurrentTime(new Date());

        }, 1000);

        return () => clearInterval(timer);

    }, []);

    // ==============================
    // CHANGE TAB
    // ==============================

    const changeTab = (tab) => {

        setActiveTab(tab);

        const params = new URLSearchParams(
            window.location.search
        );

        params.set("tab", tab);

        window.history.replaceState(
            null,
            "",
            `${window.location.pathname}?${params.toString()}`
        );

    };

    // ==============================
    // FETCH CLASSROOM
    // ==============================

    const fetchClassroom = async () => {

        try {

            const response = await fetch(
                `${API_URL}/api/classes/${id}`
            );

            const data = await response.json();

            if (response.ok) {

                setClassroom(data);

            } else {

                console.log(
                    data.message ||
                    "Could not load classroom"
                );

            }

        } catch (error) {

            console.log(
                "Error loading tutor classroom:",
                error
            );

        }

    };

    // ==============================
    // FETCH ASSIGNMENTS
    // ==============================

    const fetchAssignments = async () => {

        try {

            const response = await fetch(
                `${API_URL}/api/assignments/class/${id}`
            );

            const data = await response.json();

            if (response.ok) {

                setAssignments(
                    Array.isArray(data)
                        ? data
                        : []
                );

            }

        } catch (error) {

            console.log(
                "Error loading assignments:",
                error
            );

        }

    };

    // ==============================
    // ==============================
    // FETCH DOCUMENT ASSIGNMENTS
    // ==============================

    const fetchDocumentAssignments = async () => {

        try {

            const response = await fetch(
                `${API_URL}/api/document-assignments/class/${id}`,
                { headers: tutorAuthHeaders() }
            );

            const data = await response.json();

            if (response.ok) {

                setDocumentAssignments(
                    Array.isArray(data)
                        ? data
                        : []
                );

            }

        } catch (error) {

            console.log(
                "Error loading document assignments:",
                error
            );

        }

    };

    // FETCH LESSONS
    // ==============================

    const fetchClassReports = async () => {
        setReportsLoading(true);
        setReportsError("");
        try {
            const response = await fetch(`${API_URL}/api/reports/class/${id}`, {
                headers: tutorAuthHeaders()
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || "Could not load classroom reports.");
            setClassReports(data);
        } catch (error) {
            setReportsError(error.message || "Could not load classroom reports.");
        } finally {
            setReportsLoading(false);
        }
    };

    const fetchLessons = async () => {

        try {

            const response = await fetch(
                `${API_URL}/api/lessons/class/${id}`,
                { headers: tutorAuthHeaders() }
            );

            const data = await response.json();

            if (response.ok) {

                setLessons(
                    Array.isArray(data)
                        ? data
                        : []
                );

            }

        } catch (error) {

            console.log(
                "Error loading lessons:",
                error
            );

        }

    };

    // ==============================
    // LESSON STATUS
    // ==============================

    const getLessonStatus = (item) => {
        if (item.status === "Live") return "live";
        if (item.status === "Completed") return "completed";


        if (!item.date || !item.time) {

            return "upcoming";

        }

        try {

            const startTime = new Date(
                `${item.date}T${item.time}`
            );

            let endTime;

            if (item.endsAt) {

                endTime = new Date(
                    `${item.date}T${item.endsAt}`
                );

            } else {

                endTime = new Date(
                    startTime.getTime() +
                    Number(item.duration || 60) *
                    60 *
                    1000
                );

            }

            const now = new Date();

            if (now < startTime) {

                return "upcoming";

            }

            if (
                now >= startTime &&
                now < endTime
            ) {

                return "live";

            }

            return "completed";

        } catch (error) {

            console.log(
                "Error calculating lesson status:",
                error
            );

            return "upcoming";

        }

    };

    // ==============================
    // LESSONS BY STATUS
    // ==============================

    const liveLessons = lessons.filter(
        (item) =>
            getLessonStatus(item) === "live"
    );

    const upcomingLessons = lessons
        .filter(
            (item) =>
                getLessonStatus(item) === "upcoming"
        )
        .sort(
            (a, b) =>
                new Date(`${a.date}T${a.time}`) -
                new Date(`${b.date}T${b.time}`)
        );

    const completedLessons = lessons
        .filter(
            (item) =>
                getLessonStatus(item) === "completed"
        )
        .sort(
            (a, b) =>
                new Date(`${b.date}T${b.time}`) -
                new Date(`${a.date}T${a.time}`)
        );

    // ==============================
    // CREATE LESSON
    // ==============================

    const createLesson = async (e) => {

        e.preventDefault();

        if (!classroom?.tutorId?._id) {

            alert(
                "Tutor information is not available."
            );

            return;

        }

        try {

            const response = await fetch(
                `${API_URL}/api/lessons/create`,
                {
                    method: "POST",

                    headers: tutorAuthHeaders(true),

                    body: JSON.stringify({

                        classId: id,

                        tutorId:
                            classroom.tutorId._id,

                        title:
                            lesson.title,

                        description:
                            lesson.description,

                        date:
                            lesson.date,

                        time:
                            lesson.time,

                        duration:
                            Number(
                                lesson.duration
                            )

                    })
                }
            );

            const data =
                await response.json();

            if (response.ok) {

                alert(
                    "Lesson created successfully 🚀"
                );

                setLesson({

                    title: "",
                    description: "",
                    date: "",
                    time: "",
                    duration: 60

                });

                setShowLessonForm(false);

                fetchLessons();

            } else {

                alert(
                    data.message ||
                    "Failed to create lesson"
                );

            }

        } catch (error) {

            console.log(error);

            alert(
                "Could not create lesson"
            );

        }

    };

    // ==============================
    // DELETE LESSON
    // ==============================

    const deleteLesson = async (
        lessonId,
        lessonTitle
    ) => {

        const confirmed =
            window.confirm(
                `Are you sure you want to delete "${lessonTitle}"?`
            );

        if (!confirmed) {

            return;

        }

        try {

            const response = await fetch(
                `${API_URL}/api/lessons/${lessonId}`,
                {
                    method: "DELETE",
                    headers: tutorAuthHeaders()
                }
            );

            const data =
                await response.json();

            if (response.ok) {

                alert(
                    "Lesson deleted successfully 🗑️"
                );

                fetchLessons();

            } else {

                alert(
                    data.message ||
                    "Failed to delete lesson"
                );

            }

        } catch (error) {

            console.log(
                "Delete lesson error:",
                error
            );

            alert(
                "Could not delete lesson"
            );

        }

    };

    // ==============================
    // ADD RECORDING
    // ==============================

    const addRecording = async (item) => {

        const recordingLink =
            prompt(
                "Paste the YouTube recording link:"
            );

        if (!recordingLink) {

            return;

        }

        try {

            const response = await fetch(
                `${API_URL}/api/lessons/${item._id}/recording`,
                {
                    method: "PUT",

                    headers: tutorAuthHeaders(true),

                    body: JSON.stringify({

                        recordingLink:
                            recordingLink.trim()

                    })
                }
            );

            const data =
                await response.json();

            if (response.ok) {

                alert(
                    "Recording added successfully 🎬"
                );

                fetchLessons();

            } else {

                alert(
                    data.message ||
                    "Failed to add recording"
                );

            }

        } catch (error) {

            console.log(
                "Add recording error:",
                error
            );

            alert(
                "Could not add recording"
            );

        }

    };

    // ==============================
    // JOIN LIVEKIT CLASSROOM
    // ==============================

    const joinLesson = async (lessonItem) => {
        if (!lessonItem?._id) { alert("Lesson details are missing."); return; }
        try {
            const response = await fetch(`${API_URL}/api/lessons/${lessonItem._id}/start-live`, {
                method: "POST",
                headers: tutorAuthHeaders(true),
                body: JSON.stringify({})
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || "Could not start the live lesson.");
            const startedLesson = data.lesson || { ...lessonItem, status: "Live" };
            setLessons(current => current.map(item => String(item._id) === String(lessonItem._id) ? { ...item, ...startedLesson, status: "Live" } : item));
            setEmbeddedView({ type: "meeting", lesson: { ...lessonItem, ...startedLesson, status: "Live" } });
            setLessonView("live");
        } catch (error) {
            alert(error.message || "Could not start the live lesson.");
        }
    };

    // ==============================
    // WATCH RECORDING
    // ==============================

    const watchRecording = (link) => {
        if (!link) {
            alert("Recording is not available yet.");
            return;
        }
        let url = String(link).trim();
        const youtube = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
        if (youtube) url = `https://www.youtube-nocookie.com/embed/${youtube[1]}`;
        setEmbeddedView({ type: "recording", url });
    };

    // ==============================
    // CREATE ANNOUNCEMENT
    // ==============================

    const createAnnouncement = async (e) => {

        e.preventDefault();

        try {

            const response = await fetch(
                `${API_URL}/api/classes/${id}/announcement`,
                {
                    method: "PUT",

                    headers: tutorAuthHeaders(true),

                    body: JSON.stringify({

                        title:
                            announcement.title,

                        message:
                            announcement.message

                    })
                }
            );

            const data =
                await response.json();

            if (response.ok) {

                alert(
                    "Announcement created 🚀"
                );

                setAnnouncement({

                    title: "",
                    message: ""

                });

                setShowAnnouncementForm(false);

                fetchClassroom();

            } else {

                alert(
                    data.message ||
                    "Failed to create announcement"
                );

            }

        } catch (error) {

            console.log(error);

            alert(
                "Could not create announcement"
            );

        }

    };

    // ==============================
    // DELETE ANNOUNCEMENT
    // ==============================

    const deleteAnnouncement = async (
        announcementId,
        announcementTitle
    ) => {

        const confirmed =
            window.confirm(
                `Are you sure you want to delete "${announcementTitle}"?`
            );

        if (!confirmed) {

            return;

        }

        try {

            const response = await fetch(
                `${API_URL}/api/classes/${id}/announcement/${announcementId}`,
                {
                    method: "DELETE",
                    headers: tutorAuthHeaders()
                }
            );

            const data =
                await response.json();

            if (response.ok) {

                alert(
                    "Announcement deleted successfully 🗑️"
                );

                fetchClassroom();

            } else {

                alert(
                    data.message ||
                    "Failed to delete announcement"
                );

            }

        } catch (error) {

            console.log(
                "Delete announcement error:",
                error
            );

            alert(
                "Could not delete announcement"
            );

        }

    };

    // ==============================
    // ADD QUESTION
    // ==============================

    const addQuestion = () => {

        setAssignment({

            ...assignment,

            questions: [

                ...assignment.questions,

                {
                    questionText: "",
                    marks: ""
                }

            ]

        });

    };

    // ==============================
    // REMOVE QUESTION
    // ==============================

    const removeQuestion = (index) => {

        const updatedQuestions =
            assignment.questions.filter(
                (_, i) =>
                    i !== index
            );

        setAssignment({

            ...assignment,

            questions:
                updatedQuestions

        });

    };

    // ==============================
    // CREATE ASSIGNMENT
    // ==============================

    const createAssignment = async (e) => {

        e.preventDefault();

        if (!classroom?.tutorId?._id) {

            alert(
                "Tutor information is not available."
            );

            return;

        }

        try {

            const response = await fetch(
                `${API_URL}/api/assignments/create`,
                {
                    method: "POST",

                    headers: tutorAuthHeaders(true),

                    body: JSON.stringify({

                        classId: id,

                        tutorId:
                            classroom.tutorId._id,

                        title:
                            assignment.title,

                        description:
                            assignment.description,

                        dueDate:
                            assignment.dueDate,

                        totalMarks:
                            Number(
                                assignment.totalMarks
                            ),

                        questions:
                            assignment.questions.map(
                                (question) => ({

                                    questionText:
                                        question.questionText,

                                    marks:
                                        Number(
                                            question.marks
                                        )

                                })
                            )

                    })
                }
            );

            const data =
                await response.json();

            if (response.ok) {

                alert(
                    "Assignment created 🚀"
                );

                setAssignment({

                    title: "",
                    description: "",
                    dueDate: "",
                    totalMarks: "",

                    questions: [
                        {
                            questionText: "",
                            marks: ""
                        }
                    ]

                });

                setShowAssignmentForm(false);

                fetchAssignments();

            } else {

                alert(
                    data.message ||
                    "Failed to create assignment"
                );

            }

        } catch (error) {

            console.log(error);

            alert(
                "Could not create assignment"
            );

        }

    };

    // ==============================
    const createDocumentAssignment = async (e) => {
        e.preventDefault();

        if (!classroom?.tutorId?._id) {
            alert("Tutor information is not available.");
            return;
        }

        if (!documentAssignment.document) {
            alert("Please select a PDF or Word document.");
            return;
        }

        try {
            const formData = new FormData();

            formData.append("classId", id);
            formData.append("tutorId", classroom.tutorId._id);
            formData.append("title", documentAssignment.title);
            formData.append("description", documentAssignment.description);
            formData.append("totalMarks", documentAssignment.totalMarks);
            formData.append("dueDate", documentAssignment.dueDate);
            formData.append("document", documentAssignment.document);

            const response = await fetch(
                `${API_URL}/api/document-assignments/create`,
                {
                    method: "POST",
                    headers: tutorAuthHeaders(),
                    body: formData
                }
            );

            const data = await response.json();

            if (response.ok) {
                alert("Document Assignment created 🚀");

                setDocumentAssignment({
                    title: "",
                    description: "",
                    totalMarks: "",
                    dueDate: "",
                    document: null
                });

                setShowDocumentAssignmentForm(false);
                fetchDocumentAssignments();
            } else {
                alert(
                    data.message ||
                    "SERVER ERROR: " + (data.message || "Unknown error") + (data.error ? " | DETAIL: " + data.error : "")
                );
            }
        } catch (error) {
            console.log(
                "Create document assignment error:",
                error
            );

            alert(
                "Could not create document assignment"
            );
        }
    };
    // DELETE ASSIGNMENT
    // ==============================

    const deleteAssignment = async (
        assignmentId,
        assignmentTitle
    ) => {

        const confirmed =
            window.confirm(
                `Are you sure you want to delete "${assignmentTitle}"?`
            );

        if (!confirmed) {

            return;

        }

        try {

            const response = await fetch(
                `${API_URL}/api/assignments/${assignmentId}`,
                {
                    method: "DELETE",
                    headers: tutorAuthHeaders()
                }
            );

            const data =
                await response.json();

            if (response.ok) {

                alert(
                    "Assignment deleted successfully 🗑️"
                );

                fetchAssignments();

            } else {

                alert(
                    data.message ||
                    "Failed to delete assignment"
                );

            }

        } catch (error) {

            console.log(
                "Delete assignment error:",
                error
            );

            alert(
                "Could not delete assignment"
            );

        }

    };

    // ==============================
    // UPLOAD MATERIAL
    // ==============================

    const uploadMaterial = async (e) => {

        e.preventDefault();

        if (!material.file) {

            alert(
                "Please select a file first."
            );

            return;

        }

        if (!classroom?.tutorId?._id) {

            alert(
                "Tutor information is not available."
            );

            return;

        }

        try {

            const formData =
                new FormData();

            formData.append(
                "title",
                material.title
            );

            formData.append(
                "description",
                material.description
            );

            formData.append(
                "classId",
                id
            );

            formData.append(
                "uploadedBy",
                classroom.tutorId._id
            );

            formData.append(
                "file",
                material.file
            );

            const response =
                await fetch(
                    `${API_URL}/api/materials/upload`,
                    {
                        method: "POST",
                        headers: tutorAuthHeaders(),
                        body: formData
                    }
                );

            const data =
                await response.json();

            if (response.ok) {

                alert(
                    "Material uploaded 🚀"
                );

                setMaterial({

                    title: "",
                    description: "",
                    file: null

                });

                setShowMaterialForm(false);

                fetchClassroom();

            } else {

                alert(
                    data.message ||
                    "Upload failed"
                );

            }

        } catch (error) {

            console.log(error);

            alert(
                "Could not upload material"
            );

        }

    };

    // ==============================
    // DELETE MATERIAL
    // ==============================

    const deleteMaterial = async (
        materialId,
        materialTitle
    ) => {

        const confirmed =
            window.confirm(
                `Are you sure you want to delete "${materialTitle}"?`
            );

        if (!confirmed) {

            return;

        }

        try {

            const response =
                await fetch(
                    `${API_URL}/api/materials/${materialId}`,
                    {
                        method: "DELETE"
                    }
                );

            const data =
                await response.json();

            if (response.ok) {

                alert(
                    "Material deleted successfully 🗑️"
                );

                fetchClassroom();

            } else {

                alert(
                    data.message ||
                    "Failed to delete material"
                );

            }

        } catch (error) {

            console.log(
                "Delete material error:",
                error
            );

            alert(
                "Could not delete material"
            );

        }

    };

    // ==============================
    // LOADING
    // ==============================

    if (!classroom) {

        return (

            <div style={styles.page}>

                <div style={styles.loadingCard}>

                    <h2>
                        📚 Loading classroom...
                    </h2>

                </div>

            </div>

        );

    }

    // ==============================
    // SAFE DATA
    // ==============================

    const announcements =
        classroom.announcements || [];

    const materials =
        classroom.materials || [];

    const learners =
        classroom.learners || [];

    // ==============================
    // MAIN
    // ==============================

    return (

        <div style={styles.page}>

            <div style={styles.container}>

                {/* ================================= */}
                {/* CLASSROOM HEADER */}
                {/* ================================= */}

                <div style={styles.header}>

                    <button
                        style={styles.backButton}
                        onClick={() => navigate(workspaceHomePath, { replace: true })}
                    >
                        ← Back
                    </button>

                    <h1>
                        📚 {classroom.className}
                    </h1>

                    <h2>
                        {classroom.subject}
                    </h2>

                    {classroom.description && (

                        <p>
                            {classroom.description}
                        </p>

                    )}

                    {classroom.tutorId && (

                        <p>

                            👨‍🏫 Tutor:{" "}

                            {classroom.tutorId.name}{" "}

                            {classroom.tutorId.surname}

                        </p>

                    )}

                </div>

                <div className="th-classroom-layout">
                  <aside className="th-classroom-sidebar" aria-label="Classroom navigation">
                    <div className="th-classroom-brand">TutorHub <span>Classroom</span></div>
                    {[['stream','📢','Announcements'],['materials','📚','Materials'],['assignments','📝','Assignments'],['submissions','📥','Submissions'],['results','✓','Results'],['reports','▥','Reports'],['lessons','🎥','Lessons'],['people','👥','People']].map(([key,icon,label]) => (
                      <button key={key} className={`th-classroom-nav ${activeTab===key?'active':''}`} onClick={()=>changeTab(key)}><span>{icon}</span>{label}</button>
                    ))}
                  </aside>
                  <main className="th-classroom-content">
                {activeTab === "submissions" && (
                    <section className="th-classroom-workspace-panel">
                        <h2>📥 Submissions</h2>
                        <p>Choose an assignment to review learner work and mark submissions. Marks remain hidden from learners until you release them under Results.</p>
                        {assignments.length === 0 && documentAssignments.length === 0 ? <p>No assignments have been created for this class yet.</p> : [...assignments, ...documentAssignments].map(item => (
                            <article className="th-classroom-work-row" key={item._id}>
                                <div><strong>{item.title}</strong><small>{item.dueDate ? `Due ${new Date(item.dueDate).toLocaleDateString()}` : "No due date"}</small></div>
                                <button onClick={() => openAssignmentSubmissions(item)}>View submissions →</button>
                            </article>
                        ))}
                    </section>
                )}

                {activeTab === "results" && (
                    <section className="th-classroom-workspace-panel">
                        <h2>✓ Results</h2>
                        <p>Review marking progress and decide when to release results. Re-marking automatically hides that learner's result until you release it again.</p>
                        {assignments.length === 0 && documentAssignments.length === 0 ? <p>Results will appear here after learners submit assignments.</p> : [...assignments, ...documentAssignments].map(item => (
                            <article className="th-classroom-work-row" key={item._id}>
                                <div><strong>{item.title}</strong><small>Manage marks and learner visibility</small></div>
                                <button onClick={() => openAssignmentSubmissions(item)}>Manage results →</button>
                            </article>
                        ))}
                    </section>
                )}

                {activeTab === "reports" && (
                    <section className="th-classroom-workspace-panel th-classroom-reports">
                        <div className="th-classroom-reports-heading">
                            <div>
                                <h2>▥ Class Reports &amp; Analytics</h2>
                                <p>Average learner performance for each assignment, calculated from marked submissions only.</p>
                            </div>
                            <button type="button" onClick={fetchClassReports} disabled={reportsLoading}>
                                {reportsLoading ? "Refreshing…" : "↻ Refresh reports"}
                            </button>
                        </div>
                        {reportsLoading && !classReports ? <p>Loading class performance…</p> : null}
                        {reportsError ? <div className="th-classroom-report-error" role="alert"><span>{reportsError}</span><button type="button" onClick={fetchClassReports}>Try again</button></div> : null}
                        {classReports && (
                            <>
                                <div className="th-classroom-report-summary">
                                    <article><span>Class average</span><strong>{classReports.classAveragePercentage == null ? "—" : `${Number(classReports.classAveragePercentage).toFixed(1)}%`}</strong></article>
                                    <article><span>Assignments marked</span><strong>{classReports.markedAssignmentCount} / {classReports.assignmentCount}</strong></article>
                                    <article><span>Learners in class</span><strong>{classReports.classroom?.learnerCount ?? learners.length}</strong></article>
                                </div>
                                <div className="th-classroom-report-empty" style={{ textAlign: "left", marginTop: 22 }}>
                                    <h3>Attendance report</h3>
                                    <p>{classReports.attendanceSessionCount || 0} completed lesson registers · attendance is based on completed sessions.</p>
                                    {classReports.attendanceReports?.length ? <div style={{ overflowX: "auto" }}><table style={{ width: "100%", borderCollapse: "collapse", minWidth: 560 }}><thead><tr><th style={{ textAlign: "left", padding: 9 }}>Learner</th><th style={{ textAlign: "left", padding: 9 }}>Lessons</th><th style={{ textAlign: "left", padding: 9 }}>Attended</th><th style={{ textAlign: "left", padding: 9 }}>Absent</th><th style={{ textAlign: "left", padding: 9 }}>Attendance</th><th style={{ textAlign: "left", padding: 9 }}>Minutes</th></tr></thead><tbody>{classReports.attendanceReports.map(row => <tr key={row.learnerId}><td style={{ padding: 9 }}>{row.learnerName}</td><td style={{ padding: 9 }}>{row.lessonsHeld}</td><td style={{ padding: 9 }}>{row.attended}</td><td style={{ padding: 9 }}>{row.absent}</td><td style={{ padding: 9 }}><strong>{row.attendancePercentage}%</strong></td><td style={{ padding: 9 }}>{row.totalMinutes}</td></tr>)}</tbody></table><button type="button" onClick={() => { const rows=[["Learner","Lessons","Attended","Absent","Attendance %","Minutes"],...classReports.attendanceReports.map(r=>[r.learnerName,r.lessonsHeld,r.attended,r.absent,r.attendancePercentage,r.totalMinutes])];const csv=rows.map(row=>row.map(v=>`"${String(v??"").replaceAll('"','""')}"`).join(",")).join("\n");const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="class-attendance-report.csv";a.click();URL.revokeObjectURL(url); }}>Export attendance CSV</button></div> : <p>No completed attendance records yet.</p>}
                                </div>
                                {!classReports.assignmentReports?.length ? (
                                    <div className="th-classroom-report-empty"><h3>No assignment reports yet</h3><p>Create assignments and mark learner submissions. Their average percentages will appear here.</p></div>
                                ) : (
                                    <div className="th-classroom-report-chart" role="group" aria-label="Average percentage by assignment">
                                        <div className="th-classroom-report-axis"><span>Assignment</span><span>Average percentage</span></div>
                                        {classReports.assignmentReports.map((item) => {
                                            const value = item.averagePercentage == null ? null : Math.max(0, Math.min(100, Number(item.averagePercentage)));
                                            return (
                                                <article className="th-classroom-report-row" key={`${item.kind}-${item.id}`}>
                                                    <div className="th-classroom-report-row-top">
                                                        <div><strong>{item.title}</strong><small>{item.kind} · {item.markedCount} marked / {item.submittedCount} submitted</small></div>
                                                        <div className="th-classroom-report-value">
                                                            <strong>{value == null ? "Not marked" : `${value.toFixed(1)}%`}</strong>
                                                            <small>{item.averageMark == null ? "No marks yet" : `Average ${item.averageMark} / ${item.totalMarks}`}</small>
                                                        </div>
                                                    </div>
                                                    <div className="th-classroom-report-track" role="img" aria-label={`${item.title}: ${value == null ? "not marked" : `${value.toFixed(1)} percent average`}`}>
                                                        <div className="th-classroom-report-fill" style={{ width: `${value ?? 0}%` }} />
                                                    </div>
                                                </article>
                                            );
                                        })}
                                        <div className="th-classroom-report-scale"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div>
                                    </div>
                                )}
                            </>
                        )}
                    </section>
                )}

                {/* ================================= */}
                {/* STREAM */}
                {/* ================================= */}

                {activeTab === "stream" && (

                    <div>

                        <div style={styles.sectionHeader}>

                            <div>

                                <h2>
                                    📢 Announcements
                                </h2>

                                <p>
                                    Share announcements and
                                    important updates with
                                    your learners.
                                </p>

                            </div>

                            <button
                                onClick={() =>
                                    setShowAnnouncementForm(
                                        !showAnnouncementForm
                                    )
                                }
                            >
                                {showAnnouncementForm
                                    ? "Cancel"
                                    : "+ New Announcement"
                                }
                            </button>

                        </div>

                        {showAnnouncementForm && (

                            <div style={styles.formCard}>

                                <h3>
                                    Create Announcement
                                </h3>

                                <form
                                    onSubmit={
                                        createAnnouncement
                                    }
                                >

                                    <label>
                                        Title
                                    </label>

                                    <input
                                        style={
                                            styles.input
                                        }
                                        type="text"
                                        placeholder="e.g. Test tomorrow"
                                        value={
                                            announcement.title
                                        }
                                        onChange={(e) =>
                                            setAnnouncement({
                                                ...announcement,
                                                title:
                                                    e.target.value
                                            })
                                        }
                                        required
                                    />

                                    <label>
                                        Message
                                    </label>

                                    <textarea
                                        style={
                                            styles.textarea
                                        }
                                        placeholder="Write your announcement..."
                                        value={
                                            announcement.message
                                        }
                                        onChange={(e) =>
                                            setAnnouncement({
                                                ...announcement,
                                                message:
                                                    e.target.value
                                            })
                                        }
                                        required
                                    />

                                    <button
                                        type="submit"
                                    >
                                        🚀 Publish Announcement
                                    </button>

                                </form>

                            </div>

                        )}

                        <hr />

                        {announcements.length === 0 ? (

                            <div style={styles.emptyCard}>

                                <h3>
                                    📢 No announcements yet
                                </h3>

                                <p>
                                    Create your first
                                    announcement to keep
                                    learners informed.
                                </p>

                            </div>

                        ) : (

                            announcements.map(
                                (item, index) => (

                                    <div
                                        key={
                                            item._id ||
                                            index
                                        }
                                        style={styles.card}
                                    >

                                        <h3>
                                            📢{" "}
                                            {item.title}
                                        </h3>

                                        <p>
                                            {item.message}
                                        </p>

                                        {item.createdAt && (

                                            <small>

                                                {new Date(
                                                    item.createdAt
                                                ).toLocaleString()}

                                            </small>

                                        )}

                                        <br />
                                        <br />

                                        <button
                                            onClick={() =>
                                                deleteAnnouncement(
                                                    item._id,
                                                    item.title
                                                )
                                            }
                                        >
                                            🗑️ Delete
                                        </button>

                                    </div>

                                )
                            )

                        )}

                    </div>

                )}

                {/* ================================= */}
                {/* MATERIALS */}
                {/* ================================= */}

                {activeTab === "materials" && (

                    <div>

                        <div style={styles.sectionHeader}>

                            <div>

                                <h2>
                                    📚 Learning Materials
                                </h2>

                                <p>
                                    Upload notes, documents
                                    and resources for your
                                    learners.
                                </p>

                            </div>

                            <button
                                onClick={() =>
                                    setShowMaterialForm(
                                        !showMaterialForm
                                    )
                                }
                            >
                                {showMaterialForm
                                    ? "Cancel"
                                    : "+ Add Material"
                                }
                            </button>

                        </div>

                        {showMaterialForm && (

                            <div style={styles.formCard}>

                                <h3>
                                    Upload Material
                                </h3>

                                <form
                                    onSubmit={
                                        uploadMaterial
                                    }
                                >

                                    <label>
                                        Material Title
                                    </label>

                                    <input
                                        style={
                                            styles.input
                                        }
                                        type="text"
                                        placeholder="e.g. Algebra Notes"
                                        value={
                                            material.title
                                        }
                                        onChange={(e) =>
                                            setMaterial({
                                                ...material,
                                                title:
                                                    e.target.value
                                            })
                                        }
                                        required
                                    />

                                    <label>
                                        Description
                                    </label>

                                    <textarea
                                        style={
                                            styles.textarea
                                        }
                                        placeholder="Briefly describe this material..."
                                        value={
                                            material.description
                                        }
                                        onChange={(e) =>
                                            setMaterial({
                                                ...material,
                                                description:
                                                    e.target.value
                                            })
                                        }
                                    />

                                    <label>
                                        File
                                    </label>

                                    <input
                                        type="file"
                                        onChange={(e) =>
                                            setMaterial({
                                                ...material,
                                                file:
                                                    e.target.files[0]
                                            })
                                        }
                                        required
                                    />

                                    <br />
                                    <br />

                                    <button
                                        type="submit"
                                    >
                                        🚀 Upload Material
                                    </button>

                                </form>

                            </div>

                        )}

                        <hr />

                        {materials.length === 0 ? (

                            <div style={styles.emptyCard}>

                                <h3>
                                    📚 No materials uploaded
                                </h3>

                                <p>
                                    Upload your first
                                    learning resource.
                                </p>

                            </div>

                        ) : (

                            materials.map(
                                (item, index) => (

                                    <div
                                        key={
                                            item._id ||
                                            index
                                        }
                                        style={styles.card}
                                    >

                                        <h3>
                                            📄{" "}
                                            {item.title}
                                        </h3>

                                        {item.description && (

                                            <p>
                                                {
                                                    item.description
                                                }
                                            </p>

                                        )}

                                        {item.file && (

                                            <button
                                                onClick={() =>
                                                    window.dispatchEvent(new CustomEvent("tutorhub:open-resource", { detail: { url: item.file } }))
                                                }
                                            >
                                                ⬇️ Open Material
                                            </button>

                                        )}

                                        {" "}

                                        <button
                                            onClick={() =>
                                                deleteMaterial(
                                                    item._id,
                                                    item.title
                                                )
                                            }
                                        >
                                            🗑️ Delete
                                        </button>

                                    </div>

                                )
                            )

                        )}

                    </div>

                )}

                {/* ================================= */}
                {/* ASSIGNMENTS */}
                {/* ================================= */}

                {activeTab === "assignments" && (

                    <div>

                        <div style={styles.sectionHeader}>

                            <div>

                                <h2>
                                    📝 Assignments
                                </h2>

                                <p>
                                    Create assessments and
                                    manage learner
                                    submissions.
                                </p>

                            </div>

                            <button
                                onClick={() =>
                                    setShowAssignmentForm(
                                        !showAssignmentForm
                                    )
                                }
                            >
                                {showAssignmentForm
                                    ? "Cancel"
                                    : "+ Create Assignment"
                                }
                            </button>
                            <button
                                onClick={() =>
                                    setShowDocumentAssignmentForm(
                                        !showDocumentAssignmentForm
                                    )
                                }
                            >
                                {showDocumentAssignmentForm
                                    ? "Cancel"
                                    : "+ Document Assignment"
                                }
                            </button>

                        </div>

                        {showAssignmentForm && (

                            <div style={styles.formCard}>

                                <h3>
                                    Create Assignment
                                </h3>

                                <form
                                    onSubmit={
                                        createAssignment
                                    }
                                >

                                    <label>
                                        Assignment Title
                                    </label>

                                    <input
                                        style={
                                            styles.input
                                        }
                                        type="text"
                                        placeholder="e.g. Newton's Laws Test"
                                        value={
                                            assignment.title
                                        }
                                        onChange={(e) =>
                                            setAssignment({
                                                ...assignment,
                                                title:
                                                    e.target.value
                                            })
                                        }
                                        required
                                    />

                                    <label>
                                        Due Date
                                    </label>

                                    <input
                                        style={
                                            styles.input
                                        }
                                        type="date"
                                        value={
                                            assignment.dueDate
                                        }
                                        onChange={(e) =>
                                            setAssignment({
                                                ...assignment,
                                                dueDate:
                                                    e.target.value
                                            })
                                        }
                                        required
                                    />

                                    <label>
                                        Description
                                    </label>

                                    <textarea
                                        style={
                                            styles.textarea
                                        }
                                        placeholder="Describe the assignment..."
                                        value={
                                            assignment.description
                                        }
                                        onChange={(e) =>
                                            setAssignment({
                                                ...assignment,
                                                description:
                                                    e.target.value
                                            })
                                        }
                                    />

                                    <label>
                                        Total Marks
                                    </label>

                                    <input
                                        style={
                                            styles.input
                                        }
                                        type="number"
                                        min="1"
                                        placeholder="Total marks"
                                        value={
                                            assignment.totalMarks
                                        }
                                        onChange={(e) =>
                                            setAssignment({
                                                ...assignment,
                                                totalMarks:
                                                    e.target.value
                                            })
                                        }
                                        required
                                    />

                                    <h3>
                                        Questions
                                    </h3>

                                    <button
                                        type="button"
                                        onClick={
                                            addQuestion
                                        }
                                    >
                                        + Add Question
                                    </button>

                                    {assignment.questions.map(
                                        (
                                            question,
                                            index
                                        ) => (

                                            <div
                                                key={
                                                    index
                                                }
                                                style={
                                                    styles.questionCard
                                                }
                                            >

                                                <h4>
                                                    Question{" "}
                                                    {index + 1}
                                                </h4>

                                                {assignment.questions.length >
                                                    1 && (

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            removeQuestion(
                                                                index
                                                            )
                                                        }
                                                    >
                                                        🗑 Remove
                                                    </button>

                                                )}

                                                <textarea
                                                    style={
                                                        styles.textarea
                                                    }
                                                    placeholder="Enter question"
                                                    value={
                                                        question.questionText
                                                    }
                                                    onChange={(e) => {

                                                        const updated =
                                                            [
                                                                ...assignment.questions
                                                            ];

                                                        updated[
                                                            index
                                                        ].questionText =
                                                            e.target.value;

                                                        setAssignment({

                                                            ...assignment,

                                                            questions:
                                                                updated

                                                        });

                                                    }}
                                                    required
                                                />

                                                <input
                                                    style={
                                                        styles.input
                                                    }
                                                    type="number"
                                                    min="1"
                                                    placeholder="Question marks"
                                                    value={
                                                        question.marks
                                                    }
                                                    onChange={(e) => {

                                                        const updated =
                                                            [
                                                                ...assignment.questions
                                                            ];

                                                        updated[
                                                            index
                                                        ].marks =
                                                            e.target.value;

                                                        setAssignment({

                                                            ...assignment,

                                                            questions:
                                                                updated

                                                        });

                                                    }}
                                                    required
                                                />

                                            </div>

                                        )
                                    )}

                                    <button
                                        type="submit"
                                    >
                                        🚀 Create Assignment
                                    </button>

                                </form>

                            </div>
                        )}

                        {/* DOCUMENT ASSIGNMENT FORM */}
                        {showDocumentAssignmentForm && (
                            <div style={styles.formCard}>

                                <h3>
                                    Document Assignment
                                </h3>

                                <form onSubmit={createDocumentAssignment}>

                                    <input
                                        type="text"
                                        placeholder="Assignment Title"
                                        value={documentAssignment.title}
                                        onChange={(e) =>
                                            setDocumentAssignment({
                                                ...documentAssignment,
                                                title: e.target.value
                                            })
                                        }
                                        required
                                    />

                                    <textarea
                                        placeholder="Instructions / Description"
                                        value={documentAssignment.description}
                                        onChange={(e) =>
                                            setDocumentAssignment({
                                                ...documentAssignment,
                                                description: e.target.value
                                            })
                                        }
                                    />

                                    <label>
                                        Upload PDF or Word Document
                                    </label>

                                    <input
                                        type="file"
                                        accept=".pdf,.doc,.docx"
                                        onChange={(e) =>
                                            setDocumentAssignment({
                                                ...documentAssignment,
                                                document: e.target.files[0]
                                            })
                                        }
                                        required
                                    />

                                    <input
                                        type="number"
                                        placeholder="Total Marks"
                                        value={documentAssignment.totalMarks}
                                        onChange={(e) =>
                                            setDocumentAssignment({
                                                ...documentAssignment,
                                                totalMarks: e.target.value
                                            })
                                        }
                                        min="1"
                                        required
                                    />

                                    <label>
                                        Due Date
                                    </label>

                                    <input
                                        type="datetime-local"
                                        value={documentAssignment.dueDate}
                                        onChange={(e) =>
                                            setDocumentAssignment({
                                                ...documentAssignment,
                                                dueDate: e.target.value
                                            })
                                        }
                                        required
                                    />

                                    <button type="submit">
                                        🚀 Create Document Assignment
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowDocumentAssignmentForm(false)
                                        }
                                    >
                                        Cancel
                                    </button>

                                </form>

                            </div>
                        )}

                        <hr />

                        {assignments.length === 0 && documentAssignments.length === 0 ? (

                            <div style={styles.emptyCard}>

                                <h3>
                                    📚 No assignments yet
                                </h3>

                                <p>
                                    Create an assignment
                                    to give your learners
                                    work.
                                </p>

                            </div>

                        ) : (

                            [...assignments, ...documentAssignments].map(
                                (item) => (

                                    <div
                                        key={
                                            item._id
                                        }
                                        style={styles.card}
                                    >

                                        <h3>
                                            📝{" "}
                                            {item.title}
                                        </h3>

                                        {item.description && (

                                            <p>
                                                {
                                                    item.description
                                                }
                                            </p>

                                        )}

                                        <p>

                                            📅{" "}
                                            <strong>
                                                Due Date:
                                            </strong>{" "}

                                            {item.dueDate
                                                ? new Date(
                                                    item.dueDate
                                                ).toLocaleDateString()
                                                : "No due date"
                                            }

                                        </p>

                                        <p>

                                            🏆{" "}
                                            <strong>
                                                Total Marks:
                                            </strong>{" "}

                                            {
                                                item.totalMarks
                                            }

                                        </p>

                                        <p>

                                            📝{" "}
                                            {
                                                item.questions?.length ||
                                                0
                                            }{" "}
                                            Questions

                                        </p>

                                        <button
                                            onClick={() => openAssignmentSubmissions(item)}
                                        >
                                            👥 View Submissions
                                        </button>

                                        {" "}

                                        <button
                                            onClick={() =>
                                                deleteAssignment(
                                                    item._id,
                                                    item.title
                                                )
                                            }
                                        >
                                            🗑 Delete
                                        </button>

                                    </div>

                                )
                            )

                        )}

                    </div>

                )}

                {/* ================================= */}

                {/* ================================= */}
                {/* LESSONS */}
                {/* ================================= */}

                {activeTab === "lessons" && (

                    <div>

                        <div style={styles.sectionHeader}>

                            <div>

                                <h2>
                                    🎥 Lessons
                                </h2>

                                <p>
                                    Schedule and teach live TutorHub lessons using LiveKit, with a shared teaching board, document presentation, chat and screen sharing.
                                </p>

                            </div>

                            <button
                                onClick={() =>
                                    setShowLessonForm(
                                        !showLessonForm
                                    )
                                }
                            >
                                {showLessonForm
                                    ? "Cancel"
                                    : "+ Create Lesson"
                                }
                            </button>

                        </div>

                        {showLessonForm && (

                            <div style={styles.formCard}>

                                <h3>
                                    Create New Lesson
                                </h3>

                                <form
                                    onSubmit={
                                        createLesson
                                    }
                                >

                                    <label>
                                        Lesson Title
                                    </label>

                                    <input
                                        style={
                                            styles.input
                                        }
                                        type="text"
                                        placeholder="e.g. Newton's Laws"
                                        value={
                                            lesson.title
                                        }
                                        onChange={(e) =>
                                            setLesson({
                                                ...lesson,
                                                title:
                                                    e.target.value
                                            })
                                        }
                                        required
                                    />

                                    <label>
                                        Date
                                    </label>

                                    <input
                                        style={
                                            styles.input
                                        }
                                        type="date"
                                        value={
                                            lesson.date
                                        }
                                        onChange={(e) =>
                                            setLesson({
                                                ...lesson,
                                                date:
                                                    e.target.value
                                            })
                                        }
                                        required
                                    />

                                    <label>
                                        Description
                                    </label>

                                    <textarea
                                        style={
                                            styles.textarea
                                        }
                                        placeholder="Lesson description..."
                                        value={
                                            lesson.description
                                        }
                                        onChange={(e) =>
                                            setLesson({
                                                ...lesson,
                                                description:
                                                    e.target.value
                                            })
                                        }
                                    />

                                    <label>
                                        Start Time
                                    </label>

                                    <input
                                        style={
                                            styles.input
                                        }
                                        type="time"
                                        value={
                                            lesson.time
                                        }
                                        onChange={(e) =>
                                            setLesson({
                                                ...lesson,
                                                time:
                                                    e.target.value
                                            })
                                        }
                                        required
                                    />

                                    <label>
                                        Duration
                                    </label>

                                    <select
                                        style={
                                            styles.input
                                        }
                                        value={
                                            lesson.duration
                                        }
                                        onChange={(e) =>
                                            setLesson({
                                                ...lesson,
                                                duration:
                                                    Number(
                                                        e.target.value
                                                    )
                                            })
                                        }
                                    >

                                        <option value={30}>
                                            30 minutes
                                        </option>

                                        <option value={45}>
                                            45 minutes
                                        </option>

                                        <option value={60}>
                                            1 hour
                                        </option>

                                        <option value={90}>
                                            1 hour 30 minutes
                                        </option>

                                        <option value={120}>
                                            2 hours
                                        </option>

                                        <option value={150}>
                                            2 hours 30 minutes
                                        </option>

                                        <option value={180}>
                                            3 hours
                                        </option>

                                    </select>

                                    <p style={styles.notice}>

                                        💡 As the tutor, you
                                        can enter the live classroom
                                        room before the
                                        scheduled start time
                                        to set up and wait
                                        for your learners.

                                    </p>

                                    <button
                                        type="submit"
                                    >
                                        🚀 Create Lesson
                                    </button>

                                </form>

                            </div>

                        )}

                        <hr />

                        <div
                            style={
                                styles.lessonFilters
                            }
                        >

                            <button
                                onClick={() =>
                                    setLessonView(
                                        "live"
                                    )
                                }
                            >
                                🟢 Live
                            </button>

                            <button
                                onClick={() =>
                                    setLessonView(
                                        "upcoming"
                                    )
                                }
                            >
                                🟡 Upcoming
                            </button>

                            <button
                                onClick={() =>
                                    setLessonView(
                                        "completed"
                                    )
                                }
                            >
                                🎬 Recordings
                            </button>

                        </div>

                        {lessonView === "live" && (

                            <div>

                                <h2>
                                    🟢 Live Now
                                </h2>

                                {liveLessons.length === 0 ? (

                                    <p>
                                        No lessons are
                                        live right now.
                                    </p>

                                ) : (

                                    liveLessons.map(
                                        (item) => (

                                            <LessonCard
                                                key={
                                                    item._id
                                                }
                                                lesson={
                                                    item
                                                }
                                                type="live"
                                                onDelete={
                                                    deleteLesson
                                                }
                                                onJoin={
                                                    joinLesson
                                                }
                                                onRecording={
                                                    addRecording
                                                }
                                                onWatch={
                                                    watchRecording
                                                }
                                            />

                                        )
                                    )

                                )}

                            </div>

                        )}

                        {lessonView === "upcoming" && (

                            <div>

                                <h2>
                                    🟡 Upcoming Lessons
                                </h2>

                                {upcomingLessons.length === 0 ? (

                                    <p>
                                        No upcoming lessons.
                                    </p>

                                ) : (

                                    upcomingLessons.map(
                                        (item) => (

                                            <LessonCard
                                                key={
                                                    item._id
                                                }
                                                lesson={
                                                    item
                                                }
                                                type="upcoming"
                                                onDelete={
                                                    deleteLesson
                                                }
                                                onJoin={
                                                    joinLesson
                                                }
                                                onRecording={
                                                    addRecording
                                                }
                                                onWatch={
                                                    watchRecording
                                                }
                                            />

                                        )
                                    )

                                )}

                            </div>

                        )}

                        {lessonView === "completed" && (

                            <div>

                                <h2>
                                    🎬 Recordings
                                </h2>

                                {completedLessons.length === 0 ? (

                                    <p>
                                        No completed lessons
                                        yet.
                                    </p>

                                ) : (

                                    completedLessons.map(
                                        (item) => (

                                            <LessonCard
                                                key={
                                                    item._id
                                                }
                                                lesson={
                                                    item
                                                }
                                                type="completed"
                                                onDelete={
                                                    deleteLesson
                                                }
                                                onJoin={
                                                    joinLesson
                                                }
                                                onRecording={
                                                    addRecording
                                                }
                                                onWatch={
                                                    watchRecording
                                                }
                                            />

                                        )
                                    )

                                )}

                            </div>

                        )}

                    </div>

                )}

                {/* ================================= */}
                {/* PEOPLE */}
                {/* ================================= */}

                {activeTab === "people" && (

                    <div>

                        <h2>
                            👥 People
                        </h2>

                        <h3>
                            👨‍🏫 Tutor
                        </h3>

                        {classroom.tutorId ? (

                            <div style={styles.personCard}>

                                <h3>

                                    {
                                        classroom.tutorId.name
                                    }{" "}

                                    {
                                        classroom.tutorId.surname
                                    }

                                </h3>

                                <p>
                                    Classroom Tutor
                                </p>

                            </div>

                        ) : (

                            <p>
                                Tutor information
                                unavailable.
                            </p>

                        )}

                        <hr />

                        <h3>
                            👥 Learners
                        </h3>

                        {learners.length === 0 ? (

                            <p>
                                No learners have joined
                                this classroom yet.
                            </p>

                        ) : (

                            learners.map(
                                (learner, index) => (

                                    <div
                                        key={
                                            learner._id ||
                                            index
                                        }
                                        style={
                                            styles.personCard
                                        }
                                    >

                                        <h3>

                                            👤{" "}
                                            {
                                                learner.name
                                            }{" "}
                                            {
                                                learner.surname
                                            }

                                        </h3>

                                        <p>
                                            Grade{" "}
                                            {
                                                learner.grade
                                            }
                                        </p>

                                        <p>
                                            🏫{" "}
                                            {
                                                learner.school
                                            }
                                        </p>

                                    </div>

                                )
                            )

                        )}

                    </div>

                )}

                <br />
                <br />

                <BackButton to={workspaceHomePath} />
                  </main>
                </div>

            </div>

            {embeddedView?.type === "meeting" && (
                <div className="th-live-overlay" role="dialog" aria-modal="true" aria-label="Live classroom">
                    <LiveLessonRoom lesson={embeddedView.lesson} onClose={() => setEmbeddedView(null)} />
                </div>
            )}
            {embeddedView?.type === "recording" && (
                <div className="th-live-overlay" role="dialog" aria-modal="true" aria-label="Recording">
                    <div className="th-live-modal-head">
                        <div><span className="th-live-kicker">TUTORHUB</span><strong>{embeddedView.type === "meeting" ? "Live Classroom" : "Lesson Recording"}</strong></div>
                        <button className="th-live-close" onClick={() => setEmbeddedView(null)}>Close ✕</button>
                    </div>
                    <iframe title="Lesson recording"
                        src={embeddedView.url} allow="camera; microphone; fullscreen; display-capture; autoplay; clipboard-write" allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                        className="th-live-frame" />
                </div>
            )}

        </div>

    );
}

// =============================================
// LESSON CARD
// =============================================

function LessonCard({
    lesson,
    type,
    onDelete,
    onJoin,
    onRecording,
    onWatch
}) {

    return (

        <div style={styles.card}>

            <h3>
                🎥 {lesson.title}
            </h3>

            {lesson.description && (

                <p>
                    {lesson.description}
                </p>

            )}

            <p>

                📅 <strong>Date:</strong>{" "}

                {lesson.date}

            </p>

            <p>

                ⏰ <strong>Start Time:</strong>{" "}

                {lesson.time}

            </p>

            {lesson.duration && (

                <p>

                    ⏱️ <strong>Duration:</strong>{" "}

                    {lesson.duration} minutes

                </p>

            )}

            {lesson.endsAt && (

                <p>

                    🏁 <strong>Ends at:</strong>{" "}

                    {lesson.endsAt}

                </p>

            )}

            {type === "upcoming" && (

                <div>

                    <p>

                        🟡{" "}
                        <strong>
                            Upcoming Lesson
                        </strong>

                    </p>

                    <p>

                        👨‍🏫 As the tutor, you can
                        enter the classroom early
                        to set up and wait for
                        learners.

                    </p>

                    {lesson._id && (

                        <button
                            onClick={() =>
                                onJoin(lesson)
                            }
                        >
                            🔴 Start Live Lesson
                        </button>

                    )}

                </div>

            )}

            {type === "live" && (

                <div>

                    <p>

                        🟢{" "}
                        <strong>
                            Live Now
                        </strong>

                    </p>

                    {lesson._id && (

                        <button
                            onClick={() =>
                                onJoin(lesson)
                            }
                        >
                            🔴 Join Live Lesson
                        </button>

                    )}

                </div>

            )}

            {type === "completed" && (

                <div>

                    <p>

                        ⚫{" "}
                        <strong>
                            Lesson Completed
                        </strong>

                    </p>

                    {lesson.recordingLink ? (

                        <button
                            onClick={() =>
                                onWatch(
                                    lesson.recordingLink
                                )
                            }
                        >
                            ▶️ Watch Recording
                        </button>

                    ) : (

                        <div>

                            <p>
                                🎬 Recording Coming Soon
                            </p>

                            <button
                                onClick={() =>
                                    onRecording(
                                        lesson
                                    )
                                }
                            >
                                🎬 Add YouTube Recording
                            </button>

                        </div>

                    )}

                </div>

            )}

            <br />

            <button
                onClick={() =>
                    onDelete(
                        lesson._id,
                        lesson.title
                    )
                }
            >
                🗑 Delete Lesson
            </button>

        </div>

    );
}

// =============================================
// STYLES
// =============================================

const styles = {

    // =========================================
    // PAGE
    // =========================================

    page: {
        minHeight: "100vh",
        padding: "30px 20px",
        boxSizing: "border-box",
        backgroundColor: "#f5f5f5"
    },

    container: {
        maxWidth: "1100px",
        margin: "0 auto"
    },

    // =========================================
    // LOADING
    // =========================================

    loadingCard: {
        border: "1px solid #ddd",
        padding: "30px",
        borderRadius: "12px",
        backgroundColor: "#fff",
        textAlign: "center"
    },

    // =========================================
    // HEADER
    // =========================================

    header: {
        border: "1px solid #ddd",
        padding: "25px",
        marginBottom: "18px",
        borderRadius: "12px",
        backgroundColor: "#fff"
    },

    backButton: {
        border: "none",
        backgroundColor: "transparent",
        cursor: "pointer",
        padding: "0",
        marginBottom: "15px",
        fontSize: "15px",
        fontWeight: "600"
    },

    // =========================================
    // NAVIGATION
    // =========================================

    navigation: {
        display: "flex",
        gap: "10px",
        marginBottom: "25px",
        flexWrap: "wrap",
        border: "1px solid #ddd",
        padding: "10px",
        borderRadius: "12px",
        backgroundColor: "#fff"
    },

    // BLUE TABS
    tab: {
        border: "1px solid #2563eb",
        padding: "10px 15px",
        borderRadius: "8px",
        backgroundColor: "#fff",
        color: "#2563eb",
        cursor: "pointer",
        fontSize: "14px",
        fontWeight: "600"
    },

    // ACTIVE BLUE TAB
    activeTab: {
        border: "1px solid #2563eb",
        padding: "10px 15px",
        borderRadius: "8px",
        backgroundColor: "#2563eb",
        color: "#fff",
        cursor: "pointer",
        fontSize: "14px",
        fontWeight: "600"
    },

    // =========================================
    // SECTION
    // =========================================

    sectionHeader: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: "15px",
        marginBottom: "20px"
    },

    // =========================================
    // CARDS
    // =========================================

    card: {
        border: "1px solid #ddd",
        padding: "20px",
        marginBottom: "18px",
        borderRadius: "12px",
        backgroundColor: "#fff"
    },

    emptyCard: {
        border: "1px solid #ddd",
        padding: "30px",
        marginBottom: "18px",
        borderRadius: "12px",
        backgroundColor: "#fff",
        textAlign: "center"
    },

    personCard: {
        border: "1px solid #ddd",
        padding: "20px",
        marginBottom: "18px",
        borderRadius: "12px",
        backgroundColor: "#fff"
    },

    // =========================================
    // FORMS
    // =========================================

    formCard: {
        border: "1px solid #ddd",
        padding: "20px",
        marginBottom: "20px",
        borderRadius: "12px",
        backgroundColor: "#fafafa"
    },

    input: {
        width: "100%",
        boxSizing: "border-box",
        padding: "11px",
        marginTop: "6px",
        marginBottom: "15px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        fontSize: "14px"
    },

    textarea: {
        width: "100%",
        boxSizing: "border-box",
        minHeight: "100px",
        padding: "11px",
        marginTop: "6px",
        marginBottom: "15px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        fontSize: "14px",
        resize: "vertical"
    },

    questionCard: {
        border: "1px solid #ddd",
        padding: "20px",
        marginTop: "15px",
        marginBottom: "15px",
        borderRadius: "12px",
        backgroundColor: "#fff"
    },

    notice: {
        border: "1px solid #ddd",
        padding: "12px",
        borderRadius: "8px",
        backgroundColor: "#f7f7f7",
        fontSize: "14px"
    },

    // =========================================
    // LESSON FILTERS
    // =========================================

    lessonFilters: {
        display: "flex",
        gap: "10px",
        marginBottom: "25px",
        flexWrap: "wrap"
    }

};

export default TutorClassroom;










