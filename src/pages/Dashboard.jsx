import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const [minRank, setMinRank] = useState("");
  const [maxRank, setMaxRank] = useState("");
  const [branch, setBranch] = useState("");
  const [caste, setCaste] = useState("");
  const [district, setDistrict] = useState("");
  const [collegeType, setCollegeType] = useState("");
  const [education, setEducation] = useState("");
  const [girlsOnly, setGirlsOnly] = useState(false);
  const [studentName, setStudentName] = useState("");
  const [studentRank, setStudentRank] = useState("");
  const [studentCaste, setStudentCaste] = useState("");

  const handleReset = () => {
    setMinRank("");
    setMaxRank("");
    setBranch("");
    setCaste("");
    setDistrict("");
    setCollegeType("");
    setEducation("");
    setGirlsOnly(false);
    setStudentName("");
    setStudentRank("");
    setStudentCaste("");
  };

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-container">

        {/* Dashboard Links */}
        <div className="dashboard-nav">
          <Link to="/colleges"><button>Colleges</button></Link>
          <Link to="/courses"><button>Courses</button></Link>
          <Link to="/cutoff-2023"><button>Cutoff 2023</button></Link>
          <Link to="/cutoff-2024"><button>Cutoff 2024</button></Link>
        </div>

        <div className="cutoff-header">2024 Cutoff</div>

        {/* Filters Section */}
        <div className="filters-row">
          <input
            type="number"
            placeholder="Minimum Rank"
            value={minRank}
            onChange={(e) => setMinRank(e.target.value)}
          />
          <input
            type="number"
            placeholder="Maximum Rank"
            value={maxRank}
            onChange={(e) => setMaxRank(e.target.value)}
          />

          {/* Branch Selector */}
          <select value={branch} onChange={(e) => setBranch(e.target.value)}>
            <option value="">All Branches</option>
            {["ALL","CIV","CSE","ECE","MEC","CSD","CSM","EEE","INF","PHM","AGR",
              "AIM","MIN","PET","EIE","CAD","AID","AUT","CSC","COS","CAI","DS",
              "ECA","EVT","FDE","CHE","PEE","PHE","PHD","CS","CIT","CSG","CSB",
              "CSO","CIC","CBA","EII","IOT","ASE","CSER","AI","CSEB","BIO","GIN",
              "IST","MET","NAM","MRB","ECM","CSS","CST","ECT","RBT","FDT","CSN",
              "CCC","CIA","EBM","CN","CSBS","CSW","MMM","BDT","SWE","GDT"
            ].map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>

          {/* Caste Selector */}
          <select value={caste} onChange={(e) => setCaste(e.target.value)}>
            <option value="">All Castes</option>
            {["All","OC Boys","OC Girls","BC-A Boys","BC-A Girls","BC-B Boys",
              "BC-B Girls","BC-C Boys","BC-C Girls","BC-D Boys","BC-D Girls",
              "BC-E Boys","BC-E Girls","SC Boys","SC Girls","ST Boys","ST Girls",
              "EWS GEN OU","EWS Girls OU"
            ].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>

          {/* District Selector */}
          <select value={district} onChange={(e) => setDistrict(e.target.value)}>
            <option value="">All Districts</option>
            {["Anantapur","Chittoor","East Godavari","Guntur","Krishna",
              "Kadapa (YSR Kadapa)","Kurnool","Nellore (Sri Potti Sriramulu Nellore)",
              "Prakasam","Srikakulam","Visakhapatnam","Vizianagaram","West Godavari"
            ].map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>

          {/* College Type Selector */}
          <select value={collegeType} onChange={(e) => setCollegeType(e.target.value)}>
            <option value="">All College Types</option>
            {["Private","Self Finance","University","Self Supporting","Private University"].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>

          {/* Education Selector */}
          <select value={education} onChange={(e) => setEducation(e.target.value)}>
            <option value="">All Education</option>
            <option>1</option>
          </select>
        </div>

        {/* Girls Checkbox & Reset */}
        <div className="education-girls">
          <label>
            <input
              type="checkbox"
              checked={girlsOnly}
              onChange={(e) => setGirlsOnly(e.target.checked)}
            />
            Girls Only
          </label>
          <span className="reset-link" onClick={handleReset}>Reset</span>
          <button className="search-btn">Search</button>
        </div>

        {/* Student Details Section */}
        <div className="student-details">
          <input
            type="text"
            placeholder="Student Name"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
          />
          <input
            type="number"
            placeholder="Rank"
            value={studentRank}
            onChange={(e) => setStudentRank(e.target.value)}
          />
          <input
            type="text"
            placeholder="Caste"
            value={studentCaste}
            onChange={(e) => setStudentCaste(e.target.value)}
          />
          <button className="print-btn">Print</button>
        </div>

        <hr />
      </div>
    </div>
  );
}

export default Dashboard;
