// import React from "react";

// export default function CourseDashboard() {
//   // Data
//   const sidebarMenu = [
//     { icon: "🏠", label: "Dashboard" },
//     { icon: "🎓", label: "College Finder", active: true },
//     { icon: "🗂️", label: "Assets" },
//     { icon: "📚", label: "Courses" },
//     { icon: "📺", label: "Live Sessions" },
//     { icon: "📝", label: "Test & Papers" },
//   ];

//   const courseContent = [
//     { name: "Class 01", time: "35 mins", completed: true },
//     { name: "Class 02", time: "35 mins", completed: true },
//     { name: "Help Guides", time: "35 mins", completed: true },
//     { name: "Class 03", time: "50 mins", active: true },
//     { name: "Class 04", time: "35 mins" },
//     { name: "Short Test", time: "35 mins" },
//   ];

//   // Styles
//   const colors = {
//     primary: "#726aea",
//     secondary: "#4e46e8",
//     sidebarBg: "#fff",
//     sidebarBorder: "#f0f0f0",
//     accent: "#f4f2ff",
//     contentBg: "#f8f8fc",
//     cardBg: "#fff",
//     text: "#21213b",
//     fadedText: "#7b7b8e",
//     inactive: "#a1a3b4",
//     heading: "#363674",
//     complete: "#5eb55b",
//     border: "#e4ddfb",
//     divider: "#d82be8", // For announcement pink divider
//     subtitle: "#8a7fc5", // For announcement meta text
//   };

//   const reviews = [
//     {
//       name: "Lana Steiner",
//       avatar: "https://randomuser.me/api/portraits/women/67.jpg",
//       rating: 4,
//       time: "7 days ago",
//       content: "This is going to be the placeholder for the review given by the past students",
//     },
//     {
//       name: "Lana Steiner",
//       avatar: "https://randomuser.me/api/portraits/women/67.jpg",
//       rating: 4,
//       time: "7 days ago",
//       content: "This is going to be the placeholder for the review given by the past students",
//     },
//     {
//       name: "Lana Steiner",
//       avatar: "https://randomuser.me/api/portraits/women/67.jpg",
//       rating: 4,
//       time: "7 days ago",
//       content: "This is going to be the placeholder for the review given by the past students",
//     },
//   ];

//   // Star icons (SVG in JSX)
//   const StarRow = ({ rating }) => (
//     <span style={{ marginRight: 14, verticalAlign: "middle" }}>
//       {[...Array(5)].map((_, i) => (
//         <svg key={i} width="18" height="18" style={{ marginRight: 2, display: "inline-block", verticalAlign: "middle" }}>
//           <polygon
//             points="9,1 11,6.5 17,7 12.5,11 14,17 9,14 4,17 5.5,11 1,7 7,6.5"
//             fill={i < rating ? colors.star : "#ededed"}
//           />
//         </svg>
//       ))}
//     </span>
//   );

//   return (
//     <div
//       style={{
//         display: "flex",
//         minHeight: "100vh",
//         background: colors.contentBg,
//         fontFamily: "'Inter', sans-serif",
//       }}
//     >
//       {/* Sidebar */}
//       <aside
//         style={{
//           width: 250,
//           background: colors.sidebarBg,
//           padding: "32px 0 0 0",
//           display: "flex",
//           flexDirection: "column",
//           justifyContent: "space-between",
//           borderRight: `1px solid ${colors.sidebarBorder}`,
//         }}
//       >
//         <div>
//           <div
//             style={{
//               fontWeight: 600,
//               fontSize: 20,
//               padding: "0 32px 24px 32px",
//               color: "#4538d3",
//               letterSpacing: 1,
//             }}
//           >
//             FOREIGN JAO
//           </div>
//           <nav>
//             {sidebarMenu.map((item) => (
//               <div
//                 key={item.label}
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   gap: 16,
//                   padding: "16px 32px",
//                   color: item.active ? colors.secondary : "#757583",
//                   background: item.active ? colors.accent : "none",
//                   fontWeight: item.active ? 600 : 400,
//                   borderRadius: "8px 0 0 8px",
//                   marginBottom: 8,
//                   cursor: "pointer",
//                   transition: "background 0.2s",
//                 }}
//               >
//                 <span style={{ fontSize: 18 }}>{item.icon}</span>
//                 {item.label}
//               </div>
//             ))}
//           </nav>
//         </div>
//         <div
//           style={{
//             display: "flex",
//             alignItems: "center",
//             gap: 12,
//             padding: "24px 32px",
//             borderTop: `1px solid ${colors.sidebarBorder}`,
//             marginTop: 32,
//           }}
//         >
//           <img
//             src="https://randomuser.me/api/portraits/women/44.jpg"
//             alt="profile"
//             style={{ width: 40, height: 40, borderRadius: "50%" }}
//           />
//           <div>
//             <div style={{ fontWeight: 600, fontSize: 14 }}>Olivia Rhye</div>
//             <div style={{ color: colors.inactive, fontSize: 13 }}>
//               olivia@untitledui.com
//             </div>
//           </div>
//         </div>
//       </aside>

//       {/* Main Section */}
//       <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
//         {/* TopBar */}
//         <header
//           style={{
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "space-between",
//             background: "#fff",
//             padding: "16px 32px",
//             borderBottom: `1px solid ${colors.sidebarBorder}`,
//           }}
//         >
//           <input
//             style={{
//               border: "none",
//               background: colors.accent,
//               padding: "10px 20px",
//               borderRadius: 8,
//               fontSize: 15,
//               outline: "none",
//               width: 240,
//             }}
//             placeholder="Search"
//           />
//           <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
//             <span
//               className="material-icons"
//               style={{ color: "#757583", fontSize: 22 }}
//             >
//               🔔
//             </span>
//             <span
//               className="material-icons"
//               style={{ color: "#757583", fontSize: 22 }}
//             >
//               <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
//                 {/* <!-- Circle background --> */}
//                 <circle cx="24" cy="24" r="24" fill="#CCCCCC" />
//                 {/* <!-- Head --> */}
//                 <circle cx="24" cy="18" r="8" fill="#555555" />
//                 {/* <!-- Shoulders --> */}
//                 <path d="M12 38c0-8 24-8 24 0v4H12v-4z" fill="#555555" />
//               </svg>
//             </span>
//           </div>
//         </header>

//         {/* Main Content */}
//         <div style={{ flex: 1, padding: "32px 32px 0 32px" }}>
//           <div style={{ display: "flex", gap: 32, alignItems: "flex-start" }}>
//             {/* Course Main */}
//             <div
//               style={{
//                 flex: 2,
//                 maxWidth: 800,
//                 maxHeight: "calc(100vh - 150px)", // Adjust this value based on your header/topbar height
//                 overflowY: "auto",
//               }}
//             >
//               {/* Title & Instructor */}
//               <div style={{ marginBottom: 16 }}>
//                 <h1
//                   style={{
//                     margin: 0,
//                     fontSize: 28,
//                     fontWeight: 700,
//                     color: colors.text,
//                   }}
//                 >
//                   Machine Learning- Master's Course
//                 </h1>
//                 <div style={{ color: colors.fadedText, fontSize: 15 }}>
//                   <span role="img" aria-label="flag">
//                     🇺🇸
//                   </span>{" "}
//                   By Professor Aristar, Stanford University
//                 </div>
//               </div>
//               {/* Main Video */}
//               <div style={{ marginBottom: 24 }}>
//                 <div
//                   style={{
//                     background: colors.accent,
//                     width: "100%",
//                     height: 300,
//                     borderRadius: 18,
//                     overflow: "hidden",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                   }}
//                 >
//                   <video
//                     src=""
//                     controls
//                     width="100%"
//                     height="100%"
//                     style={{
//                       objectFit: "cover",
//                       background: "#e6e4ff",
//                       width: "100%",
//                       height: "100%",
//                     }}
//                     poster="https://images.unsplash.com/photo-1519125323398-675f0ddb6308"
//                   />
//                 </div>
//               </div>
//               {/* Tabs & Download Button */}
//               <div
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "space-between",
//                   margin: "24px 0 10px 0",
//                 }}
//               >
//                 <div style={{ display: "flex", gap: 32, fontSize: 16, fontWeight: 500 }}>
//                   <span
//                     style={{
//                       color: colors.secondary,
//                       borderBottom: `2.5px solid ${colors.secondary}`,
//                       paddingBottom: 2,
//                     }}
//                   >
//                     Overview
//                   </span>
//                   <span style={{ color: "#757583" }}>Q&amp;A</span>
//                   <span style={{ color: "#757583" }}>Notes</span>
//                   <span style={{ color: "#757583" }}>Announcements</span>
//                 </div>
//                 <button
//                   style={{
//                     background: colors.primary,
//                     color: "#fff",
//                     border: "none",
//                     borderRadius: 8,
//                     padding: "8px 22px",
//                     fontWeight: 600,
//                     fontSize: 15,
//                     cursor: "pointer",
//                   }}
//                 >
//                   Download Resource
//                 </button>
//               </div>

//               {/* Course Details Card */}
//               <div
//                 style={{
//                   marginTop: 18,
//                   background: colors.cardBg,
//                   borderRadius: 12,
//                   boxShadow: "0 1px 16px 0px rgba(60, 70, 115, 0.09)",
//                   padding: 24,
//                   fontSize: 15,
//                 }}
//               >
//                 <div style={{ display: "flex", justifyContent: "space-between", gap: 32 }}>
//                   <div>
//                     <div style={{ fontWeight: 700, color: "#2a2a45", marginBottom: 8 }}>
//                       Deep learning language modal - Machine Learning Course
//                     </div>
//                     <div style={{ color: colors.fadedText, fontSize: 14 }}>
//                       View all the basic details regarding the ongoing course.
//                     </div>
//                   </div>
//                   <div>
//                     <div style={{ marginBottom: 4 }}>
//                       <b>Rating:</b> 4.5/5
//                     </div>
//                     <div style={{ marginBottom: 4 }}>
//                       <b>Enrolled Students:</b> 14,500
//                     </div>
//                     <div style={{ marginBottom: 4 }}>
//                       <b>Location:</b> Stanford University, New Jersey
//                     </div>
//                     <div style={{ marginBottom: 4 }}>
//                       <b>Instructor:</b> Dr. Jarwolis Mathew
//                     </div>
//                     <div style={{ marginBottom: 4 }}>
//                       <b>Course Duration:</b> 6 Months
//                     </div>
//                     <div>
//                       <b>ACT Range:</b> 34-36
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Resources Card */}
//               <div
//                 style={{
//                   marginTop: 18,
//                   background: colors.cardBg,
//                   borderRadius: 12,
//                   boxShadow: "0 1px 16px 0px rgba(60, 70, 115, 0.09)",
//                   padding: 24,
//                   fontSize: 15,
//                 }}
//               >
//                 {/* Header Row */}
//                 <div
//                   style={{
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                     marginBottom: 18,
//                   }}
//                 >
//                   <div>
//                     <div style={{ fontWeight: 700, color: "#2a2a45", fontSize: 18, marginBottom: 4 }}>
//                       Resources
//                     </div>
//                     <div style={{ color: colors.fadedText, fontSize: 14 }}>
//                       View all the resources associated with course
//                     </div>
//                   </div>
//                   <button
//                     style={{
//                       background: "#f9f9fd",
//                       color: colors.primary,
//                       border: "1px solid #efedfd",
//                       borderRadius: 8,
//                       padding: "8px 18px",
//                       fontWeight: 600,
//                       fontSize: 15,
//                       cursor: "pointer",
//                       display: "flex",
//                       alignItems: "center",
//                       gap: 8,
//                     }}
//                   >
//                     <span className="material-icons" style={{ fontSize: 19 }}>
//                       download
//                     </span>
//                     Download All
//                   </button>
//                 </div>
//                 {/* Resources Grid */}
//                 <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
//                   {[
//                     { title: "Weekly Assignment_01", desc: "200 KB – 100% uploaded" },
//                     { title: "Weekly Assignment_02", desc: "200 KB – 100% uploaded" },
//                     { title: "Weekly Assignment_03", desc: "200 KB – 100% uploaded" },
//                     { title: "Weekly Assignment_04", desc: "200 KB – 100% uploaded" },
//                   ].map((res, i) => (
//                     <div
//                       key={i}
//                       style={{
//                         background: colors.accent,
//                         border: `1.3px solid ${colors.border}`,
//                         borderRadius: 12,
//                         padding: "18px 20px",
//                         minHeight: 68,
//                         display: "flex",
//                         alignItems: "center",
//                         gap: 14,
//                         position: "relative",
//                       }}
//                     >
//                       {/* File icon */}
//                       <span
//                         style={{
//                           display: "flex",
//                           alignItems: "center",
//                           justifyContent: "center",
//                           background: "#f2edfa",
//                           color: colors.primary,
//                           borderRadius: 8,
//                           width: 34,
//                           height: 34,
//                           fontSize: 20,
//                           marginRight: 4,
//                         }}
//                       >
//                         <svg width="19" height="22" viewBox="0 0 20 22" fill="none">
//                           <rect width="15" height="18" rx="4" fill="#726aea" fillOpacity=".13" />
//                           <rect x="4" y="3" width="7" height="2" rx="1" fill="#726aea" />
//                           <rect x="4" y="6" width="5" height="2" rx="1" fill="#726aea" />
//                         </svg>
//                       </span>
//                       <div>
//                         <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 3 }}>
//                           {res.title}
//                         </div>
//                         <div style={{ fontSize: 13, color: "#8a7fc5" }}>{res.desc}</div>
//                       </div>
//                       <span
//                         style={{
//                           marginLeft: "auto",
//                           color: colors.primary,
//                           background: "#dfd7fe",
//                           borderRadius: "50%",
//                           width: 23,
//                           height: 23,
//                           display: "flex",
//                           alignItems: "center",
//                           justifyContent: "center",
//                           fontWeight: 800,
//                           fontSize: 17,
//                         }}
//                       >
//                         <span className="material-icons" style={{ fontSize: "18px" }}>
//                           ✓
//                         </span>
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               </div>


//               <div
//                 style={{
//                   background: colors.cardBg,
//                   borderRadius: 14,
//                   boxShadow: "0 1px 16px 0px rgba(60, 70, 115, 0.09)",
//                   padding: "28px 28px 18px 28px",
//                   fontSize: 15,
//                   marginTop: 18,
//                   maxWidth: 850,
//                   width: "100%",
//                 }}
//               >
//                 {/* Header */}
//                 <div
//                   style={{
//                     fontWeight: 700,
//                     color: colors.heading,
//                     fontSize: 18,
//                     marginBottom: 2,
//                   }}
//                 >
//                   Announcements
//                 </div>
//                 <div style={{ color: colors.fadedText, fontSize: 14, marginBottom: 12 }}>
//                   View all the announcements which has been announced by the instructor
//                 </div>

//                 {/* Pink Divider */}
//                 <div
//                   style={{
//                     height: 4,
//                     width: "100%",
//                     background: colors.divider,
//                     margin: "5px 0 18px 0",
//                     borderRadius: 2,
//                   }}
//                 />

//                 {/* Announcements List */}
//                 <div>
//                   {[1, 2].map((id) => (
//                     <div
//                       key={id}
//                       style={{
//                         display: "flex",
//                         alignItems: "flex-start",
//                         gap: 12,
//                         marginBottom: 22,
//                         paddingBottom: 8,
//                       }}
//                     >
//                       {/* User Avatar */}
//                       <img
//                         src="https://randomuser.me/api/portraits/women/65.jpg"
//                         alt="user"
//                         style={{
//                           width: 36,
//                           height: 36,
//                           borderRadius: "50%",
//                           marginTop: 2,
//                           flexShrink: 0,
//                         }}
//                       />

//                       <div style={{ flex: 1 }}>
//                         {/* Header Row (Name + Date) */}
//                         <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
//                           <span style={{ fontWeight: 600, fontSize: 15, color: "#181143" }}>
//                             Lana Steiner
//                           </span>
//                           <span style={{ fontSize: 13, color: "#9a97ad" }}>21 days ago</span>
//                         </div>

//                         {/* Meta */}
//                         <div
//                           style={{
//                             color: colors.subtitle,
//                             fontWeight: 600,
//                             fontSize: 14,
//                             margin: "3px 0 8px 0",
//                           }}
//                         >
//                           Posted as announcements
//                         </div>
//                         {/* Description */}
//                         <div
//                           style={{
//                             color: "#34315e",
//                             fontSize: 15,
//                             lineHeight: 1.6,
//                             marginBottom: 7,
//                             whiteSpace: "pre-line",
//                           }}
//                         >
//                           This is going to be the placeholder for the announcement which will be posted by the instructor of the course. This is going to be the placeholder for the announcement which will be posted by the instructor of the course. This is going to be the placeholder for the announcement which will be posted by the instructor of the course. This is going to be the placeholder for the announcement which will be posted by the instructor of the course. This is going to be the placeholder for the announcement which will be posted by the instructor of the course. This is going to be the placeholder for the announcement which will be posted by the instructor of the course.
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//               <div
//                 style={{
//                   background: colors.cardBg,
//                   borderRadius: 13,
//                   boxShadow: "0 1px 16px 0px rgba(60,70,115,0.09)",
//                   padding: "22px 26px 22px 26px",
//                   maxWidth: 800,
//                   marginTop: 18,
//                   fontSize: 15,
//                 }}
//               >
//                 {/* Header */}
//                 <div style={{ fontWeight: 700, color: colors.heading, fontSize: 19, marginBottom: 4 }}>
//                   Reviews
//                 </div>
//                 <div style={{ color: colors.fadedText, fontSize: 14, marginBottom: 7 }}>
//                   View all the reviews which has been shared by the past students
//                 </div>
//                 {/* Divider */}
//                 <div style={{ height: 1, background: colors.divider, margin: "7px 0 18px 0", width: "100%" }} />

//                 {/* Reviews List */}
//                 {reviews.map((review, i) => (
//                   <div key={i} style={{ display: "flex", gap: 17, marginBottom: 32 }}>
//                     {/* Avatar */}
//                     <img
//                       src={review.avatar}
//                       alt={review.name}
//                       style={{
//                         width: 43,
//                         height: 43,
//                         borderRadius: "50%",
//                         objectFit: "cover",
//                         marginTop: 4,
//                       }}
//                     />
//                     {/* Main Content */}
//                     <div style={{ flex: 1 }}>
//                       {/* Name + Stars + Time */}
//                       <div style={{ fontWeight: 600, fontSize: 15 }}>
//                         {review.name}
//                       </div>
//                       <div style={{ display: "flex", alignItems: "center", gap: 7, margin: "6px 0 3px 0", fontSize: 14 }}>
//                         <StarRow rating={review.rating} />
//                         <span style={{ color: "#7b7b8e", fontWeight: 400, fontSize: 14 }}>{review.time}</span>
//                       </div>
//                       {/* Review text */}
//                       <div style={{ color: "#181143", fontSize: 15, margin: "6px 0 6px 0" }}>
//                         {review.content}
//                       </div>
//                       {/* Actions */}
//                       <div>
//                         <a
//                           href="#"
//                           style={{
//                             color: colors.primary,
//                             fontWeight: 600,
//                             fontSize: 14,
//                             textDecoration: "none",
//                             display: "inline-block",
//                             marginBottom: 3,
//                           }}
//                         >
//                           Read More
//                         </a>
//                         <span
//                           style={{
//                             marginLeft: 24,
//                             color: "#606088",
//                             fontSize: 18,
//                             verticalAlign: "middle",
//                             cursor: "pointer",
//                             display: "inline-block",
//                           }}
//                           title="Reply"
//                         >
//                           <svg width="20" height="20" viewBox="0 0 20 20" style={{ verticalAlign: "middle" }}>
//                             <path d="M8.5 2l-7.5 8h5v8h5v-8h5l-7.5-8z" fill="#606088" />
//                           </svg>
//                         </span>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>


//             </div>

//             {/* Course Content Sidebar */}
//             <aside
//               style={{
//                 minWidth: 250,
//                 background: colors.cardBg,
//                 borderRadius: 16,
//                 boxShadow: "0 1px 8px 0px rgba(80, 90, 130, 0.09)",
//                 padding: "24px 24px 8px 24px",
//                 marginTop: 28,
//               }}
//             >
//               <div
//                 style={{
//                   fontWeight: 700,
//                   color: colors.heading,
//                   fontSize: 18,
//                   marginBottom: 22,
//                 }}
//               >
//                 Course Content
//               </div>
//               <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
//                 {courseContent.map((item) => (
//                   <div
//                     key={item.name}
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       gap: 12,
//                       fontSize: 15,
//                       color: item.completed
//                         ? colors.complete
//                         : item.active
//                           ? colors.secondary
//                           : "#8183a3",
//                       padding: "8px 0",
//                       borderRadius: 8,
//                       fontWeight: 500,
//                       background: item.active ? colors.accent : "none",
//                     }}
//                   >
//                     {item.completed ? (
//                       <span
//                         style={{
//                           background: colors.complete,
//                           color: "#fff",
//                           borderRadius: "50%",
//                           padding: "2px 6px",
//                           fontSize: 14,
//                         }}
//                       >
//                         ✓
//                       </span>
//                     ) : (
//                       <span
//                         style={{
//                           width: 16,
//                           height: 16,
//                           borderRadius: "50%",
//                           border: `2px solid #dfdfef`,
//                           display: "inline-block",
//                         }}
//                       />
//                     )}
//                     <span>{item.name}</span>
//                     <span
//                       style={{
//                         marginLeft: "auto",
//                         fontSize: 13,
//                         background: colors.contentBg,
//                         padding: "3px 10px",
//                         borderRadius: 8,
//                         color: "#b2b0d7",
//                       }}
//                     >
//                       {item.time}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </aside>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
import React from "react";

export default function CourseDashboard() {
  // Data
  const sidebarMenu = [
    { icon: "🏠", label: "Dashboard" },
    { icon: "🎓", label: "College Finder", active: true },
    { icon: "🗂️", label: "Assets" },
    { icon: "📚", label: "Courses" },
    { icon: "📺", label: "Live Sessions" },
    { icon: "📝", label: "Test & Papers" },
  ];

  const courseContent = [
    { name: "Class 01", time: "35 mins", completed: true },
    { name: "Class 02", time: "35 mins", completed: true },
    { name: "Help Guides", time: "35 mins", completed: true },
    { name: "Class 03", time: "50 mins", active: true },
    { name: "Class 04", time: "35 mins" },
    { name: "Short Test", time: "35 mins" },
  ];

  const colors = {
    primary: "#726aea",
    secondary: "#4e46e8",
    sidebarBg: "#fff",
    sidebarBorder: "#f0f0f0",
    accent: "#f4f2ff",
    contentBg: "#f8f8fc",
    cardBg: "#fff",
    text: "#21213b",
    fadedText: "#7b7b8e",
    inactive: "#a1a3b4",
    heading: "#363674",
    complete: "#5eb55b",
    border: "#e4ddfb",
    divider: "#d82be8",
    subtitle: "#8a7fc5",
    star: "#f7b731",
  };

  const reviews = [
    {
      name: "Lana Steiner",
      avatar: "https://randomuser.me/api/portraits/women/67.jpg",
      rating: 4,
      time: "7 days ago",
      content: "This is going to be the placeholder for the review given by the past students",
    },
    {
      name: "Lana Steiner",
      avatar: "https://randomuser.me/api/portraits/women/67.jpg",
      rating: 4,
      time: "7 days ago",
      content: "This is going to be the placeholder for the review given by the past students",
    },
    {
      name: "Lana Steiner",
      avatar: "https://randomuser.me/api/portraits/women/67.jpg",
      rating: 4,
      time: "7 days ago",
      content: "This is going to be the placeholder for the review given by the past students",
    },
  ];

  const StarRow = ({ rating }) => (
    <span style={{ marginRight: 14, verticalAlign: "middle" }}>
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          width="18"
          height="18"
          style={{ marginRight: 2, display: "inline-block", verticalAlign: "middle" }}
          aria-hidden="true"
          focusable="false"
        >
          <polygon
            points="9,1 11,6.5 17,7 12.5,11 14,17 9,14 4,17 5.5,11 1,7 7,6.5"
            fill={i < rating ? colors.star : "#ededed"}
          />
        </svg>
      ))}
    </span>
  );

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: colors.contentBg,
        fontFamily: "'Inter', sans-serif",
        flexDirection: "column",
      }}
    >
      {/* Container with max-width and centered */}
      <div
        style={{
          display: "flex",
          flex: 1,
          maxWidth: 1280,
          // margin: "0 auto",
          width: "100%",
          // padding: "1px",
          boxSizing: "border-box",
          minHeight: "100vh",
        }}
      >
        {/* Sidebar */}
        <aside
          style={{
            flexShrink: 0,
            width: 250,
            background: colors.sidebarBg,
            padding: "32px 0 0 0",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            borderRight: `1px solid ${colors.sidebarBorder}`,
            boxSizing: "border-box",
            position: "sticky",
            top: 0,
            // height: "calc(100vh - 32px)",
          }}
        >
          <div>
            <div
              style={{
                fontWeight: 600,
                fontSize: 20,
                padding: "0 32px 24px 32px",
                color: "#4538d3",
                letterSpacing: 1,
                userSelect: "none",
              }}
            >
              FOREIGN JAO
            </div>
            <nav>
              {sidebarMenu.map((item) => (
                <div
                  key={item.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    padding: "16px 32px",
                    color: item.active ? colors.secondary : "#757583",
                    background: item.active ? colors.accent : "none",
                    fontWeight: item.active ? 600 : 400,
                    borderRadius: "8px 0 0 8px",
                    marginBottom: 8,
                    cursor: "pointer",
                    transition: "background 0.2s",
                    userSelect: "none",
                  }}
                >
                  <span style={{ fontSize: 18 }}>{item.icon}</span>
                  {item.label}
                </div>
              ))}
            </nav>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "24px 32px",
              borderTop: `1px solid ${colors.sidebarBorder}`,
              marginTop: 32,
            }}
          >
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="profile"
              style={{ width: 40, height: 40, borderRadius: "50%" }}
            />
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>Olivia Rhye</div>
              <div style={{ color: colors.inactive, fontSize: 13, userSelect: "text" }}>
                olivia@untitledui.com
              </div>
            </div>
          </div>
        </aside>

        {/* Main content container */}
        <main
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            marginLeft: 24,
            minWidth: 0,
          }}
        >
          {/* TopBar */}
          <header
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: "#fff",
              padding: "16px 32px",   // <-- Remove horizontal padding for full width
              borderBottom: `1px solid ${colors.sidebarBorder}`,
              flexShrink: 0,
            }}
          >
            <input
              style={{
                border: "none",
                background: colors.accent,
                padding: "10px 20px",
                borderRadius: 8,
                fontSize: 15,
                outline: "none",
                width: 240,
                boxSizing: "border-box",
              }}
              placeholder="Search"
              aria-label="Search"
            />
            <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
              <span
                role="img"
                aria-label="notifications"
                style={{ color: "#757583", fontSize: 22, cursor: "pointer" }}
                title="Notifications"
              >
                🔔
              </span>
              <span
                role="img"
                aria-label="profile"
                style={{ color: "#757583", fontSize: 22, cursor: "pointer" }}
                title="User Profile"
              >
                👤
              </span>
            </div>
          </header>

          {/* Scrollable main content */}
          <section
            style={{
              flex: 1,
              padding: "32px 0 0 0",
              overflowY: "auto",
              minHeight: 0,
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 32,
                minWidth: 0,
              }}
            >
              {/* Primary content area */}
              <article
                style={{
                  flex: "1 1 600px",
                  maxWidth: 800,
                  minWidth: 0,
                  maxHeight: "80vh",
                  // maxHeight: "calc(100vh - 200px)",
                  overflowY: "auto",
                  boxSizing: "border-box",
                  paddingRight: 8,
                }}
              >
                {/* Title & Instructor */}
                <div style={{ marginBottom: 16 }}>
                  <h1
                    style={{
                      margin: 0,
                      fontSize: 28,
                      fontWeight: 700,
                      color: colors.text,
                    }}
                  >
                    Machine Learning- Master's Course
                  </h1>
                  <div style={{ color: colors.fadedText, fontSize: 15 }}>
                    <span role="img" aria-label="flag">
                      🇺🇸
                    </span>{" "}
                    By Professor Aristar, Stanford University
                  </div>
                </div>

                {/* Main Video */}
                <div style={{ marginBottom: 24 }}>
                  <div
                    style={{
                      background: colors.accent,
                      width: "100%",
                      height: 300,
                      borderRadius: 18,
                      overflow: "hidden",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <video
                      src=""
                      controls
                      width="100%"
                      height="100%"
                      style={{
                        objectFit: "cover",
                        background: "#e6e4ff",
                      }}
                      poster="https://images.unsplash.com/photo-1519125323398-675f0ddb6308"
                    />
                  </div>
                </div>

                {/* Tabs & Download Button */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    margin: "24px 0 10px 0",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      gap: 32,
                      fontSize: 16,
                      fontWeight: 500,
                      flexWrap: "wrap",
                    }}
                  >
                    <span
                      style={{
                        color: colors.secondary,
                        borderBottom: `2.5px solid ${colors.secondary}`,
                        paddingBottom: 2,
                        cursor: "pointer",
                      }}
                    >
                      Overview
                    </span>
                    <span style={{ color: "#757583", cursor: "pointer" }}>Q&amp;A</span>
                    <span style={{ color: "#757583", cursor: "pointer" }}>Notes</span>
                    <span style={{ color: "#757583", cursor: "pointer" }}>
                      Announcements
                    </span>
                  </div>
                  <button
                    style={{
                      background: colors.primary,
                      color: "#fff",
                      border: "none",
                      borderRadius: 8,
                      padding: "8px 22px",
                      fontWeight: 600,
                      fontSize: 15,
                      cursor: "pointer",
                    }}
                    aria-label="Download Resource"
                  >
                    Download Resource
                  </button>
                </div>

                {/* Course Details Card */}
                <section
                  style={{
                    marginTop: 18,
                    background: colors.cardBg,
                    borderRadius: 12,
                    boxShadow: "0 1px 16px 0px rgba(60, 70, 115, 0.09)",
                    padding: 24,
                    fontSize: 15,
                  }}
                  aria-label="Course Details"
                >
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 32 }}>
                    <div>
                      <div style={{ fontWeight: 700, color: "#2a2a45", marginBottom: 8 }}>
                        Deep learning language modal - Machine Learning Course
                      </div>
                      <div style={{ color: colors.fadedText, fontSize: 14 }}>
                        View all the basic details regarding the ongoing course.
                      </div>
                    </div>
                    <div>
                      <div style={{ marginBottom: 4 }}>
                        <b>Rating:</b> 4.5/5
                      </div>
                      <div style={{ marginBottom: 4 }}>
                        <b>Enrolled Students:</b> 14,500
                      </div>
                      <div style={{ marginBottom: 4 }}>
                        <b>Location:</b> Stanford University, New Jersey
                      </div>
                      <div style={{ marginBottom: 4 }}>
                        <b>Instructor:</b> Dr. Jarwolis Mathew
                      </div>
                      <div style={{ marginBottom: 4 }}>
                        <b>Course Duration:</b> 6 Months
                      </div>
                      <div>
                        <b>ACT Range:</b> 34-36
                      </div>
                    </div>
                  </div>
                </section>

                {/* Resources Card */}
                <section
                  style={{
                    marginTop: 18,
                    background: colors.cardBg,
                    borderRadius: 12,
                    boxShadow: "0 1px 16px 0px rgba(60, 70, 115, 0.09)",
                    padding: 24,
                    fontSize: 15,
                  }}
                  aria-label="Resources"
                >
                  {/* Header Row */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 18,
                      flexWrap: "wrap",
                      gap: 12,
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, color: "#2a2a45", fontSize: 18, marginBottom: 4 }}>
                        Resources
                      </div>
                      <div style={{ color: colors.fadedText, fontSize: 14 }}>
                        View all the resources associated with course
                      </div>
                    </div>
                    <button
                      style={{
                        background: "#f9f9fd",
                        color: colors.primary,
                        border: "1px solid #efedfd",
                        borderRadius: 8,
                        padding: "8px 18px",
                        fontWeight: 600,
                        fontSize: 15,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                      }}
                      aria-label="Download All Resources"
                    >
                      <span className="material-icons" style={{ fontSize: 19 }}>
                        download
                      </span>
                      Download All
                    </button>
                  </div>
                  {/* Resources Grid */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 18,
                    }}
                  >
                    {[
                      { title: "Weekly Assignment_01", desc: "200 KB – 100% uploaded" },
                      { title: "Weekly Assignment_02", desc: "200 KB – 100% uploaded" },
                      { title: "Weekly Assignment_03", desc: "200 KB – 100% uploaded" },
                      { title: "Weekly Assignment_04", desc: "200 KB – 100% uploaded" },
                    ].map((res, i) => (
                      <div
                        key={i}
                        style={{
                          background: colors.accent,
                          border: `1.3px solid ${colors.border}`,
                          borderRadius: 12,
                          padding: "18px 20px",
                          minHeight: 68,
                          display: "flex",
                          alignItems: "center",
                          gap: 14,
                          position: "relative",
                        }}
                      >
                        {/* File icon */}
                        <span
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            background: "#f2edfa",
                            color: colors.primary,
                            borderRadius: 8,
                            width: 34,
                            height: 34,
                            fontSize: 20,
                            marginRight: 4,
                          }}
                        >
                          <svg width="19" height="22" viewBox="0 0 20 22" fill="none">
                            <rect width="15" height="18" rx="4" fill="#726aea" fillOpacity=".13" />
                            <rect x="4" y="3" width="7" height="2" rx="1" fill="#726aea" />
                            <rect x="4" y="6" width="5" height="2" rx="1" fill="#726aea" />
                          </svg>
                        </span>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 3 }}>
                            {res.title}
                          </div>
                          <div style={{ fontSize: 13, color: "#8a7fc5" }}>{res.desc}</div>
                        </div>
                        <span
                          style={{
                            marginLeft: "auto",
                            color: colors.primary,
                            background: "#dfd7fe",
                            borderRadius: "50%",
                            width: 23,
                            height: 23,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: 800,
                            fontSize: 17,
                          }}
                        >
                          <span className="material-icons" style={{ fontSize: "18px" }}>
                            ✓
                          </span>
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Announcements Card */}
                <section
                  style={{
                    background: colors.cardBg,
                    borderRadius: 14,
                    boxShadow: "0 1px 16px 0px rgba(60, 70, 115, 0.09)",
                    padding: "28px 28px 18px 28px",
                    fontSize: 15,
                    marginTop: 18,
                    maxWidth: 850,
                    width: "100%",
                  }}
                  aria-label="Announcements"
                >
                  <div
                    style={{
                      fontWeight: 700,
                      color: colors.heading,
                      fontSize: 18,
                      marginBottom: 2,
                    }}
                  >
                    Announcements
                  </div>
                  <div style={{ color: colors.fadedText, fontSize: 14, marginBottom: 12 }}>
                    View all the announcements which has been announced by the instructor
                  </div>

                  {/* Pink Divider */}
                  <div
                    style={{
                      height: 4,
                      width: "100%",
                      background: colors.divider,
                      margin: "5px 0 18px 0",
                      borderRadius: 2,
                    }}
                  />

                  {/* Announcements List */}
                  <div>
                    {[1, 2].map((id) => (
                      <div
                        key={id}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 12,
                          marginBottom: 22,
                          paddingBottom: 8,
                        }}
                      >
                        {/* User Avatar */}
                        <img
                          src="https://randomuser.me/api/portraits/women/65.jpg"
                          alt="user"
                          style={{
                            width: 36,
                            height: 36,
                            borderRadius: "50%",
                            marginTop: 2,
                            flexShrink: 0,
                          }}
                        />

                        <div style={{ flex: 1 }}>
                          {/* Header Row (Name + Date) */}
                          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                            <span style={{ fontWeight: 600, fontSize: 15, color: "#181143" }}>
                              Lana Steiner
                            </span>
                            <span style={{ fontSize: 13, color: "#9a97ad" }}>21 days ago</span>
                          </div>

                          {/* Meta */}
                          <div
                            style={{
                              color: colors.subtitle,
                              fontWeight: 600,
                              fontSize: 14,
                              margin: "3px 0 8px 0",
                            }}
                          >
                            Posted as announcements
                          </div>
                          {/* Description */}
                          <div
                            style={{
                              color: "#34315e",
                              fontSize: 15,
                              lineHeight: 1.6,
                              marginBottom: 7,
                              whiteSpace: "pre-line",
                            }}
                          >
                            This is going to be the placeholder for the announcement which will be posted by the instructor of the course. This is going to be the placeholder for the announcement which will be posted by the instructor of the course. This is going to be the placeholder for the announcement which will be posted by the instructor of the course. This is going to be the placeholder for the announcement which will be posted by the instructor of the course. This is going to be the placeholder for the announcement which will be posted by the instructor of the course. This is going to be the placeholder for the announcement which will be posted by the instructor of the course.
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Reviews Card */}
                <section
                  style={{
                    background: colors.cardBg,
                    borderRadius: 13,
                    boxShadow: "0 1px 16px 0px rgba(60,70,115,0.09)",
                    padding: "22px 26px 22px 26px",
                    maxWidth: 800,
                    marginTop: 18,
                    fontSize: 15,
                  }}
                  aria-label="Reviews"
                >
                  <div style={{ fontWeight: 700, color: colors.heading, fontSize: 19, marginBottom: 4 }}>
                    Reviews
                  </div>
                  <div style={{ color: colors.fadedText, fontSize: 14, marginBottom: 7 }}>
                    View all the reviews which has been shared by the past students
                  </div>
                  <div style={{ height: 1, background: colors.divider, margin: "7px 0 18px 0", width: "100%" }} />

                  {/* Reviews List */}
                  {reviews.map((review, i) => (
                    <div key={i} style={{ display: "flex", gap: 17, marginBottom: 32 }}>
                      {/* Avatar */}
                      <img
                        src={review.avatar}
                        alt={review.name}
                        style={{
                          width: 43,
                          height: 43,
                          borderRadius: "50%",
                          objectFit: "cover",
                          marginTop: 4,
                        }}
                      />
                      {/* Main Content */}
                      <div style={{ flex: 1 }}>
                        {/* Name + Stars + Time */}
                        <div style={{ fontWeight: 600, fontSize: 15 }}>{review.name}</div>
                        <div style={{ display: "flex", alignItems: "center", gap: 7, margin: "6px 0 3px 0", fontSize: 14 }}>
                          <StarRow rating={review.rating} />
                          <span style={{ color: "#7b7b8e", fontWeight: 400, fontSize: 14 }}>{review.time}</span>
                        </div>
                        {/* Review text */}
                        <div style={{ color: "#181143", fontSize: 15, margin: "6px 0 6px 0" }}>
                          {review.content}
                        </div>
                        {/* Actions */}
                        <div>
                          <button
                            href="#"
                            style={{
                              background: 'none',
                              border: 'none',
                              padding: 0,
                              margin: 0,
                              color: 'blue',
                              cursor: 'pointer',
                              textDecoration: 'underline',
                              fontSize: 'inherit',
                              fontFamily: 'inherit'
                            }}
                          >
                            Read More
                          </button>
                          <span
                            style={{
                              marginLeft: 24,
                              color: "#606088",
                              fontSize: 18,
                              verticalAlign: "middle",
                              cursor: "pointer",
                              display: "inline-block",
                            }}
                            title="Reply"
                          >
                            <svg width="20" height="20" viewBox="0 0 20 20" style={{ verticalAlign: "middle" }}>
                              <path d="M8.5 2l-7.5 8h5v8h5v-8h5l-7.5-8z" fill="#606088" />
                            </svg>
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </section>
              </article>

              {/* Course Content Sidebar */}
              <aside
                style={{
                  minWidth: 250,
                  background: colors.cardBg,
                  borderRadius: 16,
                  boxShadow: "0 1px 8px 0px rgba(80, 90, 130, 0.09)",
                  padding: "24px 24px 8px 24px",
                  marginTop: 28,
                  height: "fit-content",
                  maxHeight: "calc(100vh - 180px)",
                  overflowY: "auto",
                  boxSizing: "border-box",
                }}
                aria-label="Course Content"
              >
                <div
                  style={{
                    fontWeight: 700,
                    color: colors.heading,
                    fontSize: 18,
                    marginBottom: 22,
                  }}
                >
                  Course Content
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {courseContent.map((item) => (
                    <div
                      key={item.name}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        fontSize: 15,
                        color: item.completed
                          ? colors.complete
                          : item.active
                            ? colors.secondary
                            : "#8183a3",
                        padding: "8px 0",
                        borderRadius: 8,
                        fontWeight: 500,
                        background: item.active ? colors.accent : "none",
                      }}
                    >
                      {item.completed ? (
                        <span
                          style={{
                            background: colors.complete,
                            color: "#fff",
                            borderRadius: "50%",
                            padding: "2px 6px",
                            fontSize: 14,
                          }}
                        >
                          ✓
                        </span>
                      ) : (
                        <span
                          style={{
                            width: 16,
                            height: 16,
                            borderRadius: "50%",
                            border: `2px solid #dfdfef`,
                            display: "inline-block",
                          }}
                        />
                      )}
                      <span>{item.name}</span>
                      <span
                        style={{
                          marginLeft: "auto",
                          fontSize: 13,
                          background: colors.contentBg,
                          padding: "3px 10px",
                          borderRadius: 8,
                          color: "#b2b0d7",
                        }}
                      >
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
