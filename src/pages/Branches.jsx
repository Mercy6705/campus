import React from 'react';
import './Branches.css';

function Branches() {
  const branches = [
    { sno: 1, code: 'AGR', name: 'AGRICULTURAL ENGINEERING' },
    { sno: 2, code: 'AI', name: 'ARTIFICIAL INTELLIGENCE' },
    { sno: 3, code: 'AID', name: 'ARTIFICIAL INTELLIGENCE AND DATA SCIENCE' },
    { sno: 4, code: 'AIM', name: 'ARTIFICIAL INTELLIGENCE AND MACHINE LEARNING' },
    { sno: 5, code: 'ASE', name: 'AEROSPACE ENGINEERING' },
    { sno: 6, code: 'AUT', name: 'AUTOMOBILE ENGINEERING' },
    { sno: 7, code: 'BDT', name: 'DAIRY TECHNOLOGY' },
    { sno: 8, code: 'BIO', name: 'BIO-TECHNOLOGY' },
    { sno: 9, code: 'CAD', name: 'CSE (ARTIFICIAL INTELLIGENCE & DATA SCIENCE)' },
    { sno: 10, code: 'CAI', name: 'COMP. SCI. AND ENGG. (ARTIFICIAL INTELLIGENCE )' },
    { sno: 11, code: 'CBA', name: 'COMPUTER SCIENCE ENGINEERING (BIG DATA ANALYTICS)' },
    { sno: 12, code: 'CBC', name: 'CSE- BLOCK CHAIN' },
    { sno: 13, code: 'CCC', name: 'CSE WITH SPECIALISATION IN CLOUD COMPUTING' },
    { sno: 14, code: 'CDA', name: 'CSE- DATA ANALYTICS' },
    { sno: 15, code: 'CHE', name: 'CHEMICAL ENGINEERING' },
    { sno: 16, code: 'CIA', name: 'CSE WITH SPL IN IOT & AUTOMATION' },
    { sno: 17, code: 'CIC', name: 'CSE (IOT & CYBER SECURITY WITH BLOCK CHAIN TECH)' },
    { sno: 18, code: 'CIT', name: 'COMPUTER SCIENCE AND INFORMATION TECHNOLOGY' },
    { sno: 19, code: 'CIV', name: 'CIVIL ENGINEERING' },
    { sno: 20, code: 'CN', name: 'COMPUTER NETWORKING' },
    { sno: 21, code: 'CS', name: 'CYBER SECURITY' },
    { sno: 22, code: 'CSB', name: 'COMPUTER SCIENCE AND BUSINESS SYSTEMS' },
    { sno: 23, code: 'CSBS', name: 'COMPUTER SCIENCE AND BIOSCIENCES' },
    { sno: 24, code: 'CSC', name: 'COMPUTER SCIENCE AND ENGINEERING (CYBER SECURITY)' },
    { sno: 25, code: 'CSD', name: 'COMPUTER SCIENCE AND ENGINEERING (DATA SCIENCE)' },
    { sno: 26, code: 'CSE', name: 'COMPUTER SCIENCE AND ENGINEERING' },
    { sno: 27, code: 'CSEB', name: 'COMPUTER SCIENCE AND ENGG & BUSINESS SYSTEMS' },
    { sno: 28, code: 'CSER', name: 'CSE(REGIONAL COURSE-TELUGU)' },
    { sno: 29, code: 'CSG', name: 'COMPUTER SCIENCE AND DESIGN' },
    { sno: 30, code: 'CSM', name: 'CSE(ARTIFICIAL INTELLIGENCE AND MACHINE LEARNING)' },
    { sno: 31, code: 'CSO', name: 'COMPUTER SCIENCE AND ENGINEERING (IOT)' },
    { sno: 32, code: 'CSS', name: 'COMPUTER SCIENCE AND SYSTEMS ENGINEERING' },
    { sno: 33, code: 'CST', name: 'COMPUTER SCIENCE AND TECHNOLOGY' },
    { sno: 34, code: 'CSW', name: 'COMPUTER ENGINEERING(SOFTWARE ENGINEERING)' },
    { sno: 35, code: 'CTM', name: 'CONSTRUCTION TECHNOLOGY AND MANAGEMENT' },
    { sno: 36, code: 'DS', name: 'DATA SCIENCE' },
    { sno: 37, code: 'DTD', name: 'DIGITAL TECHNIQUES FOR DESIGN AND PLANNING' },
    { sno: 38, code: 'EBM', name: 'ELECTRONICS AND COMMUNICATION ENGINEERING (BIO-MEDICAL ENGINEERING)' },
    { sno: 39, code: 'ECA', name: 'ELECTRONICS AND COMMUNICATION(ADVANCED COMMUNICATION TECHNOLOGY)' },
    { sno: 40, code: 'ECE', name: 'ELECTRONICS AND COMMUNICATION ENGINEERING' },
    { sno: 41, code: 'ECES', name: 'ELECTRONICS AND COMMUNICATION ENGINEERING -EMBEDDED SYSTEMS' },
    { sno: 42, code: 'ECM', name: 'ELECTRONICS AND COMPUTER ENGINEERING' },
    { sno: 43, code: 'ECT', name: 'ELECTRONICS AND COMMUNICATION TECHNOLOGY' },
    { sno: 44, code: 'ECV', name: 'ELECTRONICS AND COMMUNICATION ENGINEERING - VLSI DESIGN' },
    { sno: 45, code: 'EEE', name: 'ELECTRICAL AND ELECTRONICS ENGINEERING' },
    { sno: 46, code: 'EIE', name: 'ELECTRONICS AND INSTRUMENTATION ENGINEERING' },
    { sno: 47, code: 'EII', name: 'ELECTRONICS AND COMMUNICATION ENGINEERING ( INDUSTRY INTEGRATED )' },
    { sno: 48, code: 'EVT', name: 'ELECTRONICS ENGINEERING (VLSI DESIGN AND TECHNOLOGY)' },
    { sno: 49, code: 'FDE', name: 'FOOD ENGINEERING' },
    { sno: 50, code: 'FDT', name: 'FOOD TECHNOLOGY' },
    { sno: 51, code: 'FSP', name: 'FACILITIES AND SERVICES PLANNING' },
    { sno: 52, code: 'GDT', name: 'GAME DESIGN TECHNOLOGY' },
    { sno: 53, code: 'GIN', name: 'GEO-INFORMATICS' },
    { sno: 54, code: 'INF', name: 'INFORMATION TECHNOLOGY' },
    { sno: 55, code: 'IOT', name: 'INTERNET OF THINGS (IOT)' },
    { sno: 56, code: 'IST', name: 'INSTRUMENTATION ENGINEERING AND TECHNOLOGY' },
    { sno: 57, code: 'MAD', name: 'MECHANICAL AUTOMOTIVE DESIGN' },
    { sno: 58, code: 'MAU', name: 'MECHANICAL ENGINEERING(AUTOMOBILE)' },
    { sno: 59, code: 'MEC', name: 'MECHANICAL ENGINEERING' },
    { sno: 60, code: 'MET', name: 'METALLURGICAL ENGINEERING' },
    { sno: 61, code: 'MII', name: 'MECHANICAL ENGINEERING(INDUSTRY INTEGRATED)' },
    { sno: 62, code: 'MIN', name: 'MINING ENGINEERING' },
    { sno: 63, code: 'MMM', name: 'MECHANICAL AND MECHATRONICS ENGINEERING (ADDITIVE MANUFACTURING)' },
    { sno: 64, code: 'MMT', name: 'METALLURGY AND MATERIAL TECHNOLOGY' },
    { sno: 65, code: 'MRB', name: 'MECHANICAL ENGINEERING (ROBOTICS)' },
    { sno: 66, code: 'NAM', name: 'NAVAL ARCHITECTURE AND MARINE ENGINEERING' },
    { sno: 67, code: 'PEE', name: 'PETROLEUM ENGINEERING' },
    { sno: 68, code: 'PET', name: 'PETROLEUM TECHNOLOGY' },
    { sno: 69, code: 'PHD', name: 'DOCTOR OF PHARMACY (M.P.C)' },
    { sno: 70, code: 'PHE', name: 'PHARMACEUTICAL ENGINEERING' },
    { sno: 71, code: 'PHM', name: 'B.PHARMACY (M.P.C)' },
    { sno: 72, code: 'RBT', name: 'ROBOTICS' },
    { sno: 73, code: 'SWE', name: 'SOFTWARE ENGINEERING' },
    { sno: 74, code: 'TPLG', name: 'TOWN PLANNING' }
  ];

  return (
    <div className="branches-container">
      <h2>Branches</h2>
      <table>
        <thead>
          <tr>
            <th>S.NO</th>
            <th>Branch CODE</th>
            <th>Branch Name</th>
          </tr>
        </thead>
        <tbody>
          {branches.map(branch => (
            <tr key={branch.sno}>
              <td>{branch.sno}</td>
              <td>{branch.code}</td>
              <td>{branch.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <footer>© Copy Rights Reserved By Campus Logics 2025</footer>
    </div>
  );
}

export default Branches;
