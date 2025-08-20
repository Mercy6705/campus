import React, { useState, useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import "./Colleges.css";

const allColleges = [
  { code: "AARM", name: "AAR MAHAVEER ENGINEERING COLLEGE", place: "BANDLAGUDA", district: "HYD", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "ACEG", name: "A C E ENGINEERING COLLEGE (AUTONOMOUS)", place: "GHATKESAR", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "AITH", name: "ANNAMACHARYA INST OF TECHNOLOGY AND SCI", place: "HAYATHNAGAR", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "AKIT", name: "ABDULKALAM INST OF TECHNOLOGY AND SCI", place: "KOTHAGUDEM", district: "KGM", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "ANRK", name: "ANURAG ENGINEERING COLLEGE AUTONOMOUS", place: "KODAD", district: "SRP", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "ARJN", name: "ARJUN COLLEGE OF TECHNOLOGY AND SCIENCE", place: "BATASINGARAM", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "ASRA", name: "AVANTHIS SCIENTIFIC TECH AND RESEARCH ACADEMY", place: "HAYATHNAGAR", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "AURG", name: "AURORAS SCIENTIFIC AND TECHNOLOGICAL INSTITUTE", place: "GHATKESAR", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "AVIH", name: "AVANTHI INST OF ENGG AND TECHNOLOGY", place: "HAYATHNAGAR", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "AVNI", name: "AVN INST OF ENGG TECHNOLOGY (AUTONOMOUS)", place: "IBRAHIMPATAN", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "BIET", name: "BHARAT INSTITUTE OF ENGG AND TECHNOLOGY", place: "IBRAHIMPATNAM", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "BITN", name: "BALAJI INSTITUTE OF TECHNOLOGY AND SCI (AUTONOMOUS)", place: "NARSAMPET", district: "WGL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "BOMA", name: "BOMMA INST OF TECHNOLOGY AND SCI", place: "KHAMMAM", district: "KHM", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "BOSE", name: "ANU BOSE INSTT OF TECHNOLOGY", place: "PALONCHA", district: "KGM", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "BREW", name: "BHOJREDDY ENGINEERING COLLEGE FOR WOMEN", place: "SAIDABAD", district: "HYD", coEduc: "GIRLS", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "BRIG", name: "BRILLIANT GRAMMER SCHOOL EDNL SOC GRP OF INSTNS", place: "HAYATHNAGAR", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "BRIL", name: "BRILLIANT INSTT OF ENGG AND TECHNOLOGY", place: "HAYATHNAGAR", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "BSKR", name: "BHASKAR ENGINEERING COLLEGE", place: "YENKAPALLY", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "BVRI", name: "B V RAJU INSTITUTE OF TECHNOLOGY", place: "NARSAPUR", district: "MED", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "BVRW", name: "BVRIT COLLEGE OF ENGINEERING FOR WOMEN (AUTONOMOUS)", place: "BACHUPALLY", district: "MDL", coEduc: "GIRLS", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "CASR", name: "COLLEGE OF AGRICULTURAL ENGG", place: "SANGAREDDY", district: "SRD", coEduc: "COED", type: "UNIV", affiliatedTo: "PJTSAU" },
  { code: "CBIT", name: "CHAITANYA BHARATHI INSTITUTE OF TECHNOLOGY", place: "GANDIPET", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "OU" },
  { code: "CDTK", name: "COLLEGE OF DAIRY TECHNOLOGY", place: "KAMAREDDY", district: "KMR", coEduc: "COED", type: "UNIV", affiliatedTo: "PVNRTVU" },
  { code: "CFSR", name: "COLLEGE OF FOOD SCIENCE AND TECHNOLOGY", place: "RUDRUR", district: "NZB", coEduc: "COED", type: "GOV", affiliatedTo: "PJTSAU" },
  { code: "CHET", name: "SRI CHAITANYA TECHNICAL CAMPUS", place: "IBRAHIMPATAN", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "CHTN", name: "SREE CHAITANYA COLLEGE OF ENGINEERING", place: "KARIMNAGAR", district: "KRM", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "CHTS", name: "SREE CHAITANYA INST OF TECHNOLOGY SCIENCES", place: "KARIMNAGAR", district: "KRM", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "CMRG", name: "CMR TECHNICAL CAMPUS (AUTONOMOUS)", place: "KANDLAKOYA", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "CMRK", name: "C M R COLLEGE OF ENGG AND TECHNOLOGY (AUTONOMOUS)", place: "KANDLAKOYA", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "CMRM", name: "CMR INSTITUTE OF TECHNOLOGY (AUTONOMOUS)", place: "KANDLAKOYA", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "CMRN", name: "CMR ENGG COLLEGE (AUTONOMOUS)", place: "KANDLAKOYA", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "CMRP", name: "C M R COLL OF PHARMACY", place: "KANDLAKOYA", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "CVRH", name: "CVR COLLEGE OF ENGINEERING", place: "IBRAHIMPATAN", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "CVSR", name: "ANURAG UNIVERSITY (FORMERLY ANURAG GRP OF INSTNS- CVSR COLL OF ENGG)", place: "GHATKESAR", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "ANURAG UNIVERSITY" },
  { code: "DARE", name: "DARIPALLY ANANTHA RAMULU COLLOF ENGGAND TECH", place: "KHAMMAM", district: "KHM", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "DRKC", name: "D R K COLLEGE OF ENGINEERING AND TECHNOLOGY", place: "BOWRAMPET", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "DRKI", name: "D R K INSTITUTE OF SCI AND TECHNOLOGY", place: "BOWRAMPET", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "ELEN", name: "ELLENKI COLLGE OF ENGG AND TECHNOLOGY", place: "PATANCHERU", district: "SRD", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "GATE", name: "GATE INSTITUTE OF TECHNOLOGYAND SCIENCES", place: "KODAD", district: "SRP", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "GCTC", name: "GEETANJALI COLLEGE OF ENGG AND TECHNOLOGY (AUTONOMOUS)", place: "KEESARA", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "GLOB", name: "GLOBAL INST OF ENGINEERING AND TECHNOLOGY", place: "CHILKUR", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "GLWC", name: "GOKARAJU LAILAVATHI WOMENS ENGINEERING COLLEGE", place: "BACHUPALLY", district: "MDL", coEduc: "GIRLS", type: "PVT", affiliatedTo: "OU" },
  { code: "GNIT", name: "GURUNANAK INST OF TECHNOLOGY (AUTONOMOUS)", place: "IBRAHIMPATAN", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "GNPT", name: "GANAPATHI ENGINEERING COLLGE", place: "WARANGAL", district: "WGL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "GNTW", name: "G NARAYNAMMA INSTITUTE OF TECHNOLOGY AND SCI", place: "SHAIKPET", district: "HYD", coEduc: "GIRLS", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "GPRP", name: "G P R COLLEGE OF PHARMACY", place: "MEHDIPATNAM", district: "HYD", coEduc: "COED", type: "PVT", affiliatedTo: "OU" },
  { code: "GRRR", name: "GOKARAJU RANGARAJU INSTITUTE OF ENGG AND TECH", place: "BACHUPALLY", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "GURU", name: "GURU NANAK INSTITUTIONS TECHNICAL CAMPUS (AUTONOMOUS)", place: "IBRAHIMPATAN", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "HITM", name: "HYDERABAD INST OF TECHNOLOGY AND MGMT (AUTONOMOUS)", place: "MEDCHAL", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "HOLY", name: "HOLY MARY INSTITUTE OF TECH SCIENCE (AUTONOMOUS)", place: "KEESARA", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "IARE", name: "INSTITUTE OF AERONAUTICAL ENGINEERING", place: "DUNDIGAL", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "IITT", name: "INDUR INSTITUTE OF ENGINEERING AND TECHNOLOGY", place: "SIDDIPET", district: "SDP", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "INDI", name: "SRI INDU INSTITUTE OF ENGINEERING AND TECHNOLOGY (AUTONOMOUS)", place: "IBRAHIMPATAN", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "INDU", name: "SRI INDU COLLEGE OF ENGG AND TECHNOLOGY (AUTONOMOUS)", place: "IBRAHIMPATAN", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "JAYA", name: "JAYAMUKHI INSTITUTE OF TECHNOLOGY AND SCIS  (AUTONOMOUS)", place: "NARSAMPET", district: "WGL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "JBIT", name: "J B INSTITUTE OF ENGG AND TECHNOLOGY (AUTONOMOUS)", place: "YENKAPALLY", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "JMTS", name: "JYOTHISHMATHI INSTITUTE OF TECHNOLOGY AND SCI (AUTONOMOUS)", place: "KARIMNAGAR", district: "KRM", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "JNKR", name: "JNTUH UNIVERSITY COLLEGE OF ENGINEERING  JAGITIAL (AUTONOMOUS)", place: "JAGITIAL", district: "JTL", coEduc: "COED", type: "UNIV", affiliatedTo: "JNTUH" },
  { code: "JNMB", name: "JNTUH UNIVERSITY COLLEGE OF ENGINEERING  MAHABUBABAD", place: "MAHABUBABAD", district: "MHB", coEduc: "COED", type: "UNIV", affiliatedTo: "JNTUH" },
  { code: "JNPASF", name: "JNAFAU SCHOOL OF PLANNING AND ARCH - SELF FINANCE", place: "MASABTANK", district: "HYD", coEduc: "COED", type: "SF", affiliatedTo: "CONSTITUENT COLLEGE" },
  { code: "JNPL", name: "JNTUH UNIVERSITY COLLEGE OF ENGINEERING  PALAIR", place: "PALAIR", district: "KHM", coEduc: "COED", type: "UNIV", affiliatedTo: "JNTUH" },
  { code: "JNTH", name: "JNTUH UNIVERSITY COLLEGE OF ENGG SCI AND TECH HYDERABAD", place: "HYDERABAD", district: "MDL", coEduc: "COED", type: "UNIV", affiliatedTo: "JNTUH" },
  { code: "JNTHMT", name: "JNTUH UNIVERSITY COLLEGE OF ENGG SCI AND TECH  -5 YEAR INTEGRATED MTECH  SELF FINANCE", place: "KUKATPALLY", district: "MDL", coEduc: "COED", type: "SF", affiliatedTo: "JNTUH" },
  { code: "JNTM", name: "JNTUH UNIVERSITY COLLEGE OF ENGG  MANTHANI", place: "MANTHANI", district: "PDL", coEduc: "COED", type: "UNIV", affiliatedTo: "JNTUH" },
  { code: "JNTP", name: "JNTUH UNIVERSITY COLLEGE OF PHARMACEUTICAL SCIENCES SULTANPUR", place: "Sultanpur", district: "SRD", coEduc: "COED", type: "UNIV", affiliatedTo: "JNTUH" },
  { code: "JNTR", name: "JNTUH UNIVERSITY COLLEGE OF ENGINEERING RAJANNA SIRCILLA", place: "AGRAHARAM RAJANNA SIRCILLA", district: "SRC", coEduc: "COED", type: "UNIV", affiliatedTo: "JNTUH" },
  { code: "JNTS", name: "JNTUH UNIVERSITY COLLEGE OF ENGINEERING  SULTANPUR", place: "SULTANPUR", district: "SRD", coEduc: "COED", type: "UNIV", affiliatedTo: "JNTUH" },
  { code: "JNWN", name: "JNTUH UNIVERSITY COLLEGE OF ENGINEERING WANAPARTHY", place: "NARSINGAYAPALLY VILLAGE", district: "WNP", coEduc: "COED", type: "UNIV", affiliatedTo: "JNTUH" },
  { code: "JOGI", name: "JOGINPALLY B R ENGINEERING COLLEGE (AUTONOMOUS)", place: "YENKAPALLY", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "JPNE", name: "JAYA PRAKASH NARAYAN COLLEGE OF ENGINEERING", place: "MAHABUBNAGAR", district: "MBN", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "KCEA", name: "KSHATRIYA COLLEGE OF ENGINEERING", place: "ARMOOR", district: "NZB", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "KDDW", name: "KODADA INST OF TECHNOLOGY AND SCIENCE FOR WOMEN", place: "KODADA", district: "SRP", coEduc: "GIRLS", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "KGRH", name: "KG REDDY COLLEGE OF ENGG AND TECHNOLOGY (AUTONOMOUS)", place: "MOINABAD", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "KITS", name: "KAKATIYA INSTITUTE OF TECHNOLOGY AND SCI", place: "WARANGAL", district: "HNK", coEduc: "COED", type: "PVT", affiliatedTo: "KU" },
  { code: "KITW", name: "KAKATIYA INST OF TECHNOLOGY SCI FOR WOMEN", place: "NIZAMABAD", district: "NZB", coEduc: "GIRLS", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "KLRT", name: "KLRCOLLEGE OF ENGG AND TECHNOLOGY PALONCHA", place: "PALONCHA", district: "KGM", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "KMCE", name: "KESHAV MEMORIAL COLLEGE OF ENGINEERING", place: "IBRAHIMPATAN", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "KMEC", name: "KESHAV MEMORIAL ENGINEERING COLLEGE", place: "KACHWANISINGARAM", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "OU" },
  { code: "KMIT", name: "KESHAV MEMORIAL INST OF TECHNOLOGY", place: "NARAYANAGUDA", district: "HYD", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "KMTS", name: "KHAMMAM INST OF TECHNOLOGY AND SCIENCE", place: "KHAMMAM", district: "KHM", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "KNRR", name: "KASIREDDY NARAYANAREDDY COLL ENGG RES", place: "HAYATHNAGAR", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "KPRM", name: "KOMMURI PRATAP REDDY INST OF MGMT", place: "GHATKESAR", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "OU" },
  { code: "KPRT", name: "KOMMURI PRATAP REDDY INST OF TECHNOLOGY  (AUTONOMOUS)", place: "GHATKESAR", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "KRUP", name: "SRI KRUPA INSTITUTE OF PHARMACEUTICAL SCIS", place: "KONDAPAK", district: "SDP", coEduc: "COED", type: "PVT", affiliatedTo: "OU" },
  { code: "KTKM", name: "KAMALA INSTITUTE OF TECHNOLOGY AND SCIENCE", place: "HUZURABAD", district: "KRM", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "KUCE", name: "K U COLLEGE OF ENGG  KOTHAGUDEM", place: "KOTHAGUDEM", district: "KGM", coEduc: "COED", type: "UNIV", affiliatedTo: "KU" },
  { code: "KUCESF", name: "K U COLLEGE OF ENGG  KOTHAGUDEM - SELF FINANCE", place: "KOTHAGUDEM", district: "KGM", coEduc: "COED", type: "SF", affiliatedTo: "KU" },
  { code: "KUCP", name: "K U COLLEGE OF PHARMACEUTICAL SCIENCES", place: "WARANGAL", district: "HNK", coEduc: "COED", type: "UNIV", affiliatedTo: "KU" },
  { code: "KUEWSF", name: "UNIVERSITY COLLEGE OF ENGG AND TECH FOR WOMEN KU CAMPUS", place: "WARANGAL", district: "HNK", coEduc: "GIRLS", type: "SF", affiliatedTo: "KU" },
  { code: "KUWL", name: "KU COLLEGE OF ENGINEERING  AND TECHNOLOGY", place: "WARANGAL", district: "HNK", coEduc: "COED", type: "UNIV", affiliatedTo: "KU" },
  { code: "MDRK", name: "MADHIRA INSTITUTE OF TECHNOLOGY AND SCI", place: "KODAD", district: "SRP", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "MECS", name: "MATRUSRI ENGINEERING COLLEGE ( AUTONOMOUS)", place: "HYDERABAD", district: "HYD", coEduc: "COED", type: "PVT", affiliatedTo: "OU" },
  { code: "METH", name: "METHODIST COLLEGE OF ENGINEERING AND TECHNOLOGY (AUTONOMOUS)", place: "ABIDS", district: "HYD", coEduc: "COED", type: "PVT", affiliatedTo: "OU" },
  { code: "MGHA", name: "MEGHA INST OF ENGG AND TECHNOLOGY FOR WOMEN", place: "GHATKESAR", district: "MDL", coEduc: "GIRLS", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "MGIT", name: "MAHATMA GANDHI INSTITUTE OF TECHNOLOGY (AUTONOMOUS)", place: "GANDIPET", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "MGUNSF", name: "MGU COLLEGE OF ENGINEERING AND TECHNOLOGY", place: "NALGONDA", district: "NLG", coEduc: "COED", type: "SF", affiliatedTo: "MGUN" },
  { code: "MHVR", name: "MAHAVEER INSTITUTE OF SCI AND TECHNOLOGY", place: "BANDLAGUDA", district: "HYD", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "MINA", name: "MINA INST OF ENGG AND TECHNOLOGY FOR WOMEN", place: "MIRYALAGUDA", district: "NLG", coEduc: "GIRLS", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "MLID", name: "M L R INSTITUTE OF TECHNOLOGY (AUTONOMOUS)", place: "DUNDIGAL", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "MLRD", name: "MALLA REDDY COLLEGE OF ENGG  TECHNOLOGY (AUTONOMOUS)", place: "MYSAMMAGUDA", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "MLRS", name: "MARRI LAXMAN REDDY INST OF TECHNOLOGY AND MANAGEMENT (AUTONOMOUS)", place: "DUNDIGAL", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "MNRT", name: "MNRCOLLEGE OF ENGINEERING AND TECHNOLOGY", place: "SANGAREDDY", district: "SRD", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "MOTK", name: "MOTHER TERESA INSTITUTE OF SCI AND TECHNOLOGY", place: "SATHUPALLY", district: "KHM", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "MRCE", name: "MALLA REDDY COLLEGE OF ENGINEERING", place: "MYSAMMAGUDA", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "MRCW", name: "MALLA REDDY ENGG COLLEGE FOR WOMEN (AUTONOMOUS)", place: "MAISAMMAGUDA", district: "MDL", coEduc: "GIRLS", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "MREC", name: "MALLAREDDY ENGINEERING COLLEGE (AUTONOMOUS)", place: "MAISAMMAGUDA", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "MREM", name: "MALLA REDDY ENGINEERING COLLEGE AND MANAGEMENT SCIENCES", place: "MEDCHAL", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "MREW", name: "MALLA REDDY COLLEGE OF ENGINEERING FOR WOMEN", place: "MAISAMMAGUDA", district: "MDL", coEduc: "GIRLS", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "MRIT", name: "MALLAREDDY INST OF TECHNOLOGY AND SCI (AUTONOMOUS)", place: "MAISAMMAGUDA", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "MRTN", name: "ST MARTINS ENGINEERING COLLEGE (AUTONOMOUS)", place: "DHULAPALLY", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "MTEC", name: "MOTHER THERESA COLLEGE OF ENGG AND TECHNOLOGY", place: "PEDDAPALLY", district: "PDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "MVSR", name: "M V S R ENGINEERING COLLEGE (AUTONOMOUS)", place: "NADERGUL", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "OU" },
  { code: "NGIT", name: "NEIL GOGTE INST OF TECHNOLOGY", place: "KACHIVANI SINGARAM", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "OU" },
  { code: "NGMA", name: "NIGAMA ENGINEERING COLLEGE", place: "KARIMNAGAR", district: "KRM", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "NIET", name: "NETAJI INSTITUTE OF ENGINEERING AND TECHNOLOGY", place: "CHOUTUPPAL", district: "YBG", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "NNRG", name: "NALLA NARASIMHA REDDY EDNL SOC GRP OF INSTNS (AUTONOMOUS)", place: "GHATKESAR", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "NRCM", name: "NARSIMHAREDDY ENGINEERING COLLEGE (AUTONOMOUS)", place: "MAISAMMAGUDA", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "NREC", name: "NALLAMALLA REDDY ENGINEERING COLLEGE (AUTONOMOUS)", place: "GHATKESAR", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "OUCE", name: "O U COLLEGE OF ENGG  HYDERABAD", place: "HYDERABAD", district: "HYD", coEduc: "COED", type: "UNIV", affiliatedTo: "OU" },
  { code: "OUCT", name: "O U COLLEGE OF TECH  HYDERABAD", place: "HYDERABAD", district: "HYD", coEduc: "COED", type: "UNIV", affiliatedTo: "OU" },
  { code: "OUCTSF", name: "O U COLLEGE OF TECH  HYDERABAD  - SELF FINANCE", place: "HYDERABAD", district: "HYD", coEduc: "COED", type: "SF", affiliatedTo: "OU" },
  { code: "PALV", name: "PALLAVI ENGINEERING COLLEGE", place: "KUNTLOOR", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "PETW", name: "PRINCETON INST OF ENGG TECH FOR WOMEN", place: "GHATKESAR", district: "MDL", coEduc: "GIRLS", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "PLMU", name: "PALAMUR UNIVERSITY", place: "MAHABUBNAGAR", district: "MBN", coEduc: "COED", type: "UNIV", affiliatedTo: "PLMU" },
  { code: "PRIW", name: "PRIYADARSHINI INSTITUTE OF SCIENCE & TECHNOLOGY FOR WOMEN", place: "KHAMMAM", district: "KHM", coEduc: "GIRLS", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "RITW", name: "RISHI MS INST OF ENGG AND TECH FOR WOMEN", place: "KUKATPALLY", district: "MDL", coEduc: "GIRLS", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "SAIS", name: "SAI SPURTI INSTITUTE OF TECHNOLOGY", place: "SATHUPALLY", district: "KHM", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "SBIT", name: "SWARNA BHARATHI INSTITUTE OF SCI AND TECHNOLOGY", place: "KHAMMAM", district: "KHM", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "SDCP", name: "SURABHI DAYAKAR RAO COLLEGE OF PHARMACY", place: "GAJWEL", district: "SDP", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "SDES", name: "SREE DATTHA INSTITUTE OF ENGINEERING AND SCIENCE (AUTONOMOUS)", place: "IBRAHIMPATAN", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "SDEW", name: "SRIDEVI WOMENS ENGINEERING COLLEGE AUTONOMOUS", place: "GANDIPET", district: "RR", coEduc: "GIRLS", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "SDGI", name: "SREE DATTHA GRP OF INSTNS", place: "IBRAHIMPATAN", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "SIEI", name: "SIDDHARTHA INSTT OF ENGG AND TECHNOLOGY (AUTONOMOUS)", place: "IBRAHIMPATAN", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "SISG", name: "SIDDHARTHA INSTT OF TECHNOLOGY AND SCIENCES (AUTONOMOUS)", place: "GHATKESAR", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "SMSK", name: "SAMSKRUTHI COLLEGE OF ENGG AND TECHNOLOGY (AUTONOMOUS)", place: "GHATKESAR", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "SNIS", name: "SRINIDHI INSTITUTE OF SCI AND TECHNOLOGY", place: "GHATKESAR", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "SNTI", name: "SCIENT INSTITUTE OF TECHNOLOGY", place: "IBRAHIMPATAN", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "SNVM", name: "S N VANITHA PHARMACY MAHA VIDYALAYA", place: "TARNAKA", district: "HYD", coEduc: "GIRLS", type: "PVT", affiliatedTo: "OU" },
  { code: "SPEC", name: "ST PETERS ENGINEERING COLLEGE (AUTONOMOUS)", place: "MEDCHAL", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "SPHN", name: "SPHOORTHY ENGINEERING COLLEGE", place: "NADERGUL", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "SPLP", name: "STPAULS COLLEGE OF PHARMACY", place: "TURKAYAMJAL", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "OU" },
  { code: "SRHP", name: "SR UNIVERSITY ( FORMERLY S R ENGINEERING COLLEGE)", place: "HASANPARTHY", district: "HNK", coEduc: "COED", type: "PVT", affiliatedTo: "SR UNIVERSITY" },
  { code: "SRIW", name: "SUMATHI REDDY INST OF TECHNOLOGY FOR WOMEN", place: "HASANPARTHY", district: "HNK", coEduc: "GIRLS", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "SRYS", name: "SREYAS INST OF ENGG AND TECHNOLOGY (AUTONOMOUS)", place: "NAGOLE", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "STLW", name: "STANLEY COLLEGE OF ENGG AND TECHNOLOGY FOR WOMEN (AUTONOMOUS)", place: "ABIDS", district: "HYD", coEduc: "GIRLS", type: "PVT", affiliatedTo: "OU" },
  { code: "SVES", name: "SRI VENKATESWARA ENGINEERING COLLEGE", place: "SURYAPETA", district: "SRP", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "SVIT", name: "SWAMI VIVEKANANDA INST OF TECHNOLOGY", place: "SECUNDERABAD", district: "HYD", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "SVSE", name: "SVS GRP OF INSTNS - SVS INST OF TECH", place: "HANAMKONDA", district: "HNK", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "TCEK", name: "TRINITY COLLEGE OF ENGINEERING AND TECHNOLOGY", place: "PEDDAPALLY", district: "PDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "TCTK", name: "TRINITY COLLEGE OF ENGINEERING AND TECHNOLOGY", place: "KARIMNAGAR", district: "KRM", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "TKEM", name: "TEEGALA KRISHNA REDDY ENGINEERING COLLEGE (AUTONOMOUS)", place: "MIRPET", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "TKRC", name: "T K R COLLEGE OF ENGG AND TECHNOLOGY (AUTONOMOUS)", place: "MIRPET", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "TPCE", name: "TALLA PADMAVATHI COLL OF ENGINEERING", place: "KAZIPET", district: "HNK", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "TRRM", name: "TRR COLLEGE OF TECHNOLOGY", place: "MEERPET", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "VAGE", name: "VAAGDEVI COLLEGE OF ENGINEERING (AUTONOMOUS)", place: "WARANGAL", district: "WGL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "VASV", name: "VASAVI COLLEGE OF ENGINEERING", place: "HYDERABAD", district: "HYD", coEduc: "COED", type: "PVT", affiliatedTo: "OU" },
  { code: "VBIT", name: "VIGNAN BHARATI INSTITUTE OF TECHNOLOGY (AUTONOMOUS)", place: "GHATKESAR", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "VCET", name: "VISWESWARAYA COLL OF ENGG AND TECHNOLOGY", place: "IBRAHIMPATAN", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "VGNT", name: "VIGNAN INSTITUTE OF TECHNOLOGY AND SCI (AUTONOMOUS)", place: "DESHMUKHI", district: "YBG", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "VGPC", name: "VAGDEVI PHARMACY COLLEGE", place: "WARANGAL", district: "WGL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "VGSE", name: "VAAGESHWARI COLL OF ENGINEERING", place: "KARIMNAGAR", district: "KRM", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "VGWL", name: "VAGDEVI ENGINEERING COLLEGE  (AUTONOMOUS)", place: "WARANGAL", district: "WGL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "VISA", name: "VATHSALYA INSTITUTE OF SCI AND TECHNOLOGY", place: "BHONGIR", district: "YBG", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "VITS", name: "SRI VISHWESWARAYA INST OF TECHNOLOGY AND SCI", place: "MAHABUBNAGAR", district: "MBN", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "VJEC", name: "V N R VIGNANA JYOTHI INSTITUTE OF ENGG AND TECH", place: "BACHUPALLY", district: "MDL", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "VJIT", name: "VIDYAJYOTHI INSTITUTE OF TECHNOLOGY AUTONOMOUS", place: "MOINABAD", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "VJYA", name: "VIJAYA ENGINEERING COLLEGE", place: "KHAMMAM", district: "KHM", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "VMEG", name: "VARDHAMAN COLLEGE OF ENGINEERING", place: "SHAMSHABAD", district: "RR", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "VMTW", name: "VIGNANS INST OF MANAGEMENT AND TECH FOR WOMEN", place: "GHATKESAR", district: "MDL", coEduc: "GIRLS", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "VREC", name: "VIJAYA RURAL ENGINEERING COLLEGE", place: "NIZAMABAD", district: "NZB", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "VVKN", name: "VIVEKANANDA INSTT OF TECH AND SCI  BOMMAKAL", place: "KARIMNAGAR", district: "KRM", coEduc: "COED", type: "PVT", affiliatedTo: "JNTUH" },
  { code: "WITS", name: "WARANGAL INST OF TECHNOLOGY SCIENCE", place: "WARANGAL", district: "HNK", coEduc: "COED", type: "PVT", affiliatedTo: "KU" }
];

function Colleges() {
  const [selectedColleges, setSelectedColleges] = useState([]);
  const componentRef = useRef();

  const handleSelect = (college) => {
    if (!selectedColleges.includes(college)) {
      setSelectedColleges([...selectedColleges, college]);
    }
  };

  const handleDownloadPDF = () => {
    const input = componentRef.current;
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "pt", "a4");
      const imgWidth = 595;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
      pdf.save("selected-colleges.pdf");
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Selected Colleges</h2>
      <div ref={componentRef}>
        <table className="table">
          <thead>
            <tr>
              <th>S.NO</th>
              <th>Institute Code</th>
              <th>Institute Name</th>
              <th>Place</th>
              <th>District</th>
              <th>Co-Educ</th>
              <th>College Type</th>
              <th>Affiliated To</th>
            </tr>
          </thead>
          <tbody>
            {selectedColleges.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ textAlign: "center" }}>No Colleges selected</td>
              </tr>
            ) : (
              selectedColleges.map((college, index) => (
                <tr key={college.code}>
                  <td>
                    {index + 1}
                    <div style={{ display: "inline-block", marginLeft: "5px" }}>
                      <button
                        disabled={index === 0}
                        onClick={() => {
                          const newList = [...selectedColleges];
                          [newList[index], newList[index - 1]] = [newList[index - 1], newList[index]];
                          setSelectedColleges(newList);
                        }}
                      >
                        ↑
                      </button>
                      <button
                        disabled={index === selectedColleges.length - 1}
                        onClick={() => {
                          const newList = [...selectedColleges];
                          [newList[index], newList[index + 1]] = [newList[index + 1], newList[index]];
                          setSelectedColleges(newList);
                        }}
                      >
                        ↓
                      </button>
                    </div>
                  </td>
                  <td>{college.code}</td>
                  <td>{college.name}</td>
                  <td>{college.place}</td>
                  <td>{college.district}</td>
                  <td>{college.coEduc}</td>
                  <td>{college.type}</td>
                  <td>{college.affiliatedTo}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selectedColleges.length > 0 && (
        <div style={{ margin: "10px 0" }}>
          <button
            onClick={() => setSelectedColleges([])}
            style={{ padding: "8px 16px", marginRight: "10px", backgroundColor: "#f44336", color: "white", border: "none", borderRadius: "3px", cursor: "pointer" }}
          >
            Reset
          </button>
          <button
            onClick={handleDownloadPDF}
            style={{ padding: "8px 16px", backgroundColor: "#0a6f44", color: "white", border: "none", borderRadius: "3px", cursor: "pointer" }}
          >
            Download PDF
          </button>
        </div>
      )}

      <h2>All Colleges</h2>
      <table className="table">
        <thead>
          <tr>
            <th>S.NO</th>
            <th>Institute Code</th>
            <th>Institute Name</th>
            <th>Place</th>
            <th>District</th>
            <th>Co-Educ</th>
            <th>College Type</th>
            <th>Affiliated To</th>
            <th>Select</th>
          </tr>
        </thead>
        <tbody>
          {allColleges.map((college, index) => (
            <tr key={college.code}>
              <td>{index + 1}</td>
              <td>{college.code}</td>
              <td>{college.name}</td>
              <td>{college.place}</td>
              <td>{college.district}</td>
              <td>{college.coEduc}</td>
              <td>{college.type}</td>
              <td>{college.affiliatedTo}</td>
              <td>
                <button
                  onClick={() => handleSelect(college)}
                  style={{ padding: "4px 10px", backgroundColor: "#0a6f44", color: "white", border: "none", borderRadius: "3px", cursor: "pointer" }}
                >
                  Add
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Colleges;