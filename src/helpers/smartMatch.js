export function getMatchDetails(student, job) {
  if (!student || !job) return { percent: 0, suggestions: [] };

  let score = 0;
  const suggestions = [];

  // CGPA check (30 points)
  if (student.cgpa >= job.minCGPA) {
    score += 30;
  } else {
    suggestions.push(
      `Improve your CGPA to at least ${job.minCGPA} (currently ${student.cgpa})`,
    );
  }

  // Branch check (20 points)
  if (job.branches.includes(student.branch)) {
    score += 20;
  } else {
    suggestions.push(
      `Your branch (${student.branch}) is not in the eligible branches: ${job.branches.join(", ")}`,
    );
  }

  // Skills match (50 points)
  const studentSkills = (student.skills || []).map((s) => s.toLowerCase());
  const jobSkills = job.skills || [];
  const matched = jobSkills.filter((s) =>
    studentSkills.includes(s.toLowerCase()),
  );
  const skillScore =
    jobSkills.length > 0 ? (matched.length / jobSkills.length) * 50 : 50;
  score += skillScore;

  const missing = jobSkills.filter(
    (s) => !studentSkills.includes(s.toLowerCase()),
  );
  if (missing.length > 0) {
    suggestions.push(
      `Learn required skills: ${missing.slice(0, 3).join(", ")}`,
    );
  }

  // Year check bonus
  if (student.year === job.passingYear) {
    // No deduction
  } else {
    if (!suggestions.find((s) => s.includes("CGPA"))) {
      suggestions.push(
        `Ensure your passing year (${student.year}) matches job requirement (${job.passingYear})`,
      );
    }
  }

  // General suggestions if all good
  if (suggestions.length === 0) {
    suggestions.push("Add more projects to strengthen your profile");
    suggestions.push("Consider getting a relevant certification");
    suggestions.push("Improve your resume with quantified achievements");
  }

  while (suggestions.length < 3) {
    const extras = [
      "Add internship experience to stand out",
      "Build a strong GitHub profile with contributions",
      "Practice DSA and system design for interviews",
      "Improve communication skills for HR rounds",
    ];
    for (const e of extras) {
      if (!suggestions.includes(e) && suggestions.length < 3)
        suggestions.push(e);
    }
  }

  return {
    percent: Math.round(Math.min(score, 100)),
    matched,
    missing,
    suggestions: suggestions.slice(0, 3),
  };
}

export function getStatusColor(status) {
  switch (status) {
    case "Applied":
      return {
        bg: "rgba(21,170,191,0.15)",
        color: "#15aabf",
        border: "rgba(21,170,191,0.25)",
      };
    case "Shortlisted":
      return {
        bg: "rgba(18,184,134,0.15)",
        color: "#12b886",
        border: "rgba(18,184,134,0.25)",
      };
    case "Rejected":
      return {
        bg: "rgba(250,82,82,0.15)",
        color: "#fa5252",
        border: "rgba(250,82,82,0.25)",
      };
    default:
      return {
        bg: "rgba(139,154,181,0.15)",
        color: "#8b9ab5",
        border: "rgba(139,154,181,0.25)",
      };
  }
}

export function isEligible(student, job) {
  return (
    student.cgpa >= job.minCGPA &&
    job.branches.includes(student.branch) &&
    student.year === job.passingYear
  );
}
