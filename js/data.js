/**
 * MailMesh Data Store - Realistic Seed Dataset
 * Author: Aliza (HCI D4 Implementation)
 */

const SEED_EMAILS = [
  {
    id: 1,
    subject: "Section change request: CS301 (Data Structures)",
    student: "Hassan Ali",
    rollNo: "22K-4102",
    batch: "Batch 22",
    received: "2 days ago",
    opened: true,
    status: "Opened, no reply",
    statusClass: "opened",
    statusIcon: "■",
    urgent: true,
    content: `Dear Academic Office,

I am writing to formally request a section transfer for CS301 (Data Structures) from Section A to Section B. Due to my verified internship schedule on Tuesdays and Thursdays, the 8:30 AM Section A timing creates an unavoidable conflict with work commitments.

Both instructors have provisionally agreed via email, provided office approval is granted. I have attached my employer letter and transcript.

Looking forward to your favorable response.

Respectfully,
Hassan Ali (22K-4102)`
  },
  {
    id: 2,
    subject: "Marked absent by mistake in CS304 Lab",
    student: "Fatima Noor",
    rollNo: "23K-1120",
    batch: "Batch 23",
    received: "Yesterday",
    opened: true,
    status: "Opened, no reply",
    statusClass: "opened",
    statusIcon: "■",
    urgent: true,
    content: `Respected Sir/Madam,

On Monday's CS304 Database Lab, I was present in Lab 3 throughout the 3-hour session and submitted my lab task on the portal at 11:42 AM. However, in the portal attendance record, I have been marked 'Absent'.

My instructor asked me to lodge this ticket with the Academic Office so the log sheet can be cross-verified.

Thank you,
Fatima Noor`
  },
  {
    id: 3,
    subject: "FYP Supervisor slot confirmation request",
    student: "Zainab Tariq",
    rollNo: "22K-0914",
    batch: "Batch 22",
    received: "3 days ago",
    opened: false,
    status: "Not opened",
    statusClass: "unopened",
    statusIcon: "○",
    urgent: true,
    content: `AOA Academic Office,

Our group of 3 students has received verbal consent from Dr. Salman for supervising our Final Year Project on 'Federated Learning for Healthcare'. We require the official verification form from the office so the FYP committee can finalize group allocations.

Please advise on the next steps.

Best regards,
Zainab Tariq & Group (Batch 22)`
  },
  {
    id: 4,
    subject: "Hostel fee installment query",
    student: "Bilal Ahmed",
    rollNo: "24K-8190",
    batch: "Batch 24",
    received: "6 hours ago",
    opened: true,
    status: "Opened, no reply",
    statusClass: "opened",
    statusIcon: "■",
    urgent: false,
    content: `Dear Sir,

Due to bank holiday delays, my family was unable to pay the hostel dues in a single challan. Can I pay the fee in two installments before the 10th of this month?

Kindly guide me if a written application is needed.

Sincerely,
Bilal Ahmed (Hostel Room 412)`
  },
  {
    id: 5,
    subject: "Course clash in timetable (CS205 & EE102)",
    student: "Ayesha Malik",
    rollNo: "24K-3341",
    batch: "Batch 24",
    received: "20 hours ago",
    opened: false,
    status: "Not opened",
    statusClass: "unopened",
    statusIcon: "○",
    urgent: false,
    content: `Dear Academic Office,

In the newly issued timetable, Discrete Math (CS205) and Basic Electronics (EE102) are both scheduled on Wednesday at 10:00 AM in Room 5 and Room 12. Since EE102 is a prerequisite retake for me, this prevents me from attending lectures.

Could you please review the clash and advise if another section is open?

Thank you,
Ayesha Malik`
  },
  {
    id: 6,
    subject: "Urgent: Official transcript request for visa",
    student: "Usman Ghani",
    rollNo: "21K-5512",
    batch: "Batch 21",
    received: "2 hours ago",
    opened: true,
    status: "Opened, no reply",
    statusClass: "opened",
    statusIcon: "■",
    urgent: false,
    content: `Dear Staff,

I have my embassy appointment scheduled for next Tuesday and need an attested official academic transcript with the university seal. I have paid the express processing fee (Challan #98214 attached).

When may I collect the sealed envelope from Window 2?

Regards,
Usman Ghani`
  },
  {
    id: 7,
    subject: "Follow-up: Retake form submission deadline",
    student: "Sara Kamran",
    rollNo: "23K-4001",
    batch: "Batch 23",
    received: "Today, 9:15 AM",
    opened: false,
    status: "Follow-up (Not opened)",
    statusClass: "unopened",
    statusIcon: "○",
    urgent: true,
    followup: true,
    content: `Respected Sir,

This is a gentle follow-up to my inquiry sent 2 days ago regarding the retake form deadline. Has the portal deadline been extended till Friday as announced in the departmental WhatsApp notice?

Looking forward to confirmation.

Sara Kamran`
  },
  {
    id: 8,
    subject: "Lab section adjustment due to transport commute",
    student: "Mustafa Riaz",
    rollNo: "23K-7819",
    batch: "Batch 23",
    received: "Today, 10:30 AM",
    opened: false,
    status: "Not opened",
    statusClass: "unopened",
    statusIcon: "○",
    urgent: false,
    content: `Dear Sir,

My assigned lab session ends at 5:15 PM, but the university point bus for Route 14 leaves campus at 4:45 PM. Can I be shifted to the morning lab slot on Friday?

Thank you,
Mustafa Riaz`
  },
  {
    id: 9,
    subject: "Midterm attendance shortfall appeal",
    student: "Khadija Khan",
    rollNo: "22K-2309",
    batch: "Batch 22",
    received: "Today, 11:00 AM",
    opened: false,
    status: "Not opened",
    statusClass: "unopened",
    statusIcon: "○",
    urgent: false,
    content: `Respected Academic Coordinator,

I was hospitalized with dengue from Oct 12 to Oct 22 and submitted medical certificates to the clinic. My current attendance in AI stands at 73% (2% below the 75% exam threshold).

I request waiver of the shortfall in light of approved medical leave.

Regards,
Khadija Khan`
  },
  {
    id: 10,
    subject: "Need-based scholarship installment status",
    student: "Hamza Shafiq",
    rollNo: "21K-6731",
    batch: "Batch 21",
    received: "Today, 11:45 AM",
    opened: false,
    status: "Not opened",
    statusClass: "unopened",
    statusIcon: "○",
    urgent: false,
    content: `Dear Financial Aid / Academic Office,

I would like to inquire if the Fall installment of the HEC Need-Based Scholarship has been credited towards my semester tuition challan.

Kindly update me so I can finalize course enrollments.

Best,
Hamza Shafiq`
  },
  {
    id: 11,
    subject: "Elective course add/drop approval",
    student: "Maryam Siddiqui",
    rollNo: "24K-9021",
    batch: "Batch 24",
    received: "Today, 1:10 PM",
    opened: false,
    status: "Not opened",
    statusClass: "unopened",
    statusIcon: "○",
    urgent: false,
    content: `Hello,

I wish to drop 'Introduction to Management' and add 'Cyber Law' before the add/drop window closes. The faculty advisor has signed my form.

Form scan attached for processing.

Thanks,
Maryam Siddiqui`
  },
  {
    id: 12,
    subject: "Exam seating query for special accommodations",
    student: "Omer Saeed",
    rollNo: "22K-1198",
    batch: "Batch 22",
    received: "Today, 2:00 PM",
    opened: false,
    status: "Not opened",
    statusClass: "unopened",
    statusIcon: "○",
    urgent: false,
    content: `Dear Academic Office,

Due to my fractured right foot, I am currently on crutches. Could you please ensure my midterm exam seating is allocated on the Ground Floor (Seminar Hall or CS Labs) instead of 3rd Floor rooms?

Medical report attached.

Omer Saeed`
  },
  {
    id: 13,
    subject: "Transcript attestation for scholarship renewal",
    student: "Rabia Anwar",
    rollNo: "21K-3370",
    batch: "Batch 21",
    received: "5 months ago",
    semester: "Spring 2026",
    opened: true,
    status: "Opened, no reply",
    statusClass: "opened",
    statusIcon: "■",
    urgent: false,
    content: `Dear Academic Office,

I need my transcript attested for my scholarship renewal. I submitted the request form at the Registrar window, but I have not heard back since.

Could you please confirm whether it has been processed?

Thank you,
Rabia Anwar`
  },
  {
    id: 14,
    subject: "Grade correction in CS201 final exam",
    student: "Talha Mehmood",
    rollNo: "22K-2744",
    batch: "Batch 22",
    received: "4 months ago",
    semester: "Spring 2026",
    opened: false,
    status: "Not opened",
    statusClass: "unopened",
    statusIcon: "○",
    urgent: false,
    content: `Dear Academic Office,

My CS201 final exam grade appears as 52 on the portal, but my marked paper showed 62. The instructor has asked me to raise this with your office so the record can be corrected.

Regards,
Talha Mehmood`
  }
];

const SEED_FAQ_MATCHES = [
  "Sir when will registration start for Spring?",
  "Is the course registration portal opening this week?",
  "What is the exact registration date for Spring semester?",
  "When can we register courses on portal?",
  "Registration open date please?",
  "Has registration started yet for Batch 22?",
  "When does registration begin?",
  "Registration dates announcement?",
  "When will course registration open for seniors?"
];

const REASON_OPTIONS = [
  { value: "Outside university policy", label: "Outside university policy", hint: "Informs student this request violates official university regulations" },
  { value: "Please write from your official email", label: "Please write from your official university email", hint: "Protects security and privacy of student data" },
  { value: "Decided on the student portal", label: "Decided directly on the student portal", hint: "Directs student to automated self-service portal" },
  { value: "Known problem, being fixed", label: "Known system problem, currently being resolved", hint: "Student will be notified once the technical fix is deployed" }
];


// L-04: invented sample recipients for the repeated-question groups, keyed by the
// question text, so the "Send to N students?" check can list who would receive the reply.
const FAQ_SENDERS = {
  "Sir when will registration start for Spring?": { name: "Arsalan Mir", rollNo: "23K-1021" },
  "Is the course registration portal opening this week?": { name: "Sana Malik", rollNo: "22K-3314" },
  "What is the exact registration date for Spring semester?": { name: "Usman Tariq", rollNo: "24K-7745" },
  "When can we register courses on portal?": { name: "Hira Fatima", rollNo: "23K-5508" },
  "Registration open date please?": { name: "Zain Raza", rollNo: "21K-2290" },
  "Has registration started yet for Batch 22?": { name: "Maryam Shah", rollNo: "22K-6107" },
  "When does registration begin?": { name: "Daniyal Khan", rollNo: "24K-1833" },
  "Registration dates announcement?": { name: "Noor Fatima", rollNo: "23K-9264" },
  "When will course registration open for seniors?": { name: "Talha Iqbal", rollNo: "21K-4476" },
  "How can I get my transcript?": { name: "Rida Anwar", rollNo: "22K-2051" },
  "Where do I apply for an official transcript?": { name: "Faizan Butt", rollNo: "23K-3380" },
  "Transcript needed for a visa, who do I ask?": { name: "Laiba Nasir", rollNo: "24K-4912" },
  "How long does a transcript take?": { name: "Hamid Raza", rollNo: "21K-7003" },
  "Is the transcript request online?": { name: "Amna Yousaf", rollNo: "22K-8825" },
  "Transcript fee and process please": { name: "Saad Qureshi", rollNo: "23K-6671" },
  "Where can I find the fee instalment form?": { name: "Iqra Javed", rollNo: "24K-2216" },
  "How do I request fee instalments?": { name: "Shahzaib Ali", rollNo: "22K-5593" },
  "Instalment form link please": { name: "Komal Aslam", rollNo: "23K-7740" },
  "Can the fee be paid in parts?": { name: "Waleed Hassan", rollNo: "21K-1368" },
  "Last date for fee instalment request?": { name: "Anam Rafiq", rollNo: "24K-6009" }
};


// Subject line and first line of each repeated-question email, keyed by the
// question text, so the group view can show what each student actually wrote.
const FAQ_DETAILS = {
  "Sir when will registration start for Spring?": { subject: "Spring registration date", firstLine: "Sir, when will registration start for Spring?" },
  "Is the course registration portal opening this week?": { subject: "Registration portal this week?", firstLine: "Is the course registration portal opening this week?" },
  "What is the exact registration date for Spring semester?": { subject: "Exact Spring registration date", firstLine: "What is the exact registration date for Spring semester?" },
  "When can we register courses on portal?": { subject: "Course registration on portal", firstLine: "When can we register courses on the portal?" },
  "Registration open date please?": { subject: "Registration open date", firstLine: "Registration open date please?" },
  "Has registration started yet for Batch 22?": { subject: "Registration for Batch 22", firstLine: "Has registration started yet for Batch 22?" },
  "When does registration begin?": { subject: "Registration start", firstLine: "When does registration begin?" },
  "Registration dates announcement?": { subject: "Registration dates", firstLine: "Registration dates announcement?" },
  "When will course registration open for seniors?": { subject: "Registration for seniors", firstLine: "When will course registration open for seniors?" },
  "How can I get my transcript?": { subject: "Getting my transcript", firstLine: "How can I get my transcript?" },
  "Where do I apply for an official transcript?": { subject: "Official transcript application", firstLine: "Where do I apply for an official transcript?" },
  "Transcript needed for a visa, who do I ask?": { subject: "Transcript for visa", firstLine: "I need a transcript for a visa. Who do I ask?" },
  "How long does a transcript take?": { subject: "Transcript processing time", firstLine: "How long does a transcript take?" },
  "Is the transcript request online?": { subject: "Online transcript request", firstLine: "Is the transcript request online?" },
  "Transcript fee and process please": { subject: "Transcript fee and process", firstLine: "Transcript fee and process please." },
  "Where can I find the fee instalment form?": { subject: "Fee instalment form", firstLine: "Where can I find the fee instalment form?" },
  "How do I request fee instalments?": { subject: "Requesting fee instalments", firstLine: "How do I request fee instalments?" },
  "Instalment form link please": { subject: "Instalment form link", firstLine: "Instalment form link please." },
  "Can the fee be paid in parts?": { subject: "Paying fee in parts", firstLine: "Can the fee be paid in parts?" },
  "Last date for fee instalment request?": { subject: "Instalment request deadline", firstLine: "Last date for fee instalment request?" }
};
