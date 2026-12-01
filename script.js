/**
 * GrievanceIQ – India: Pan-India Grievance Root-Cause Intelligence & Repeat Prevention
 * Pure Vanilla JavaScript (ES6+) | No frameworks, no build tools, works via file://
 *
 * NOTE: All data, classifications, root-cause hypotheses, and state/district metrics
 * in this prototype are synthetic demonstration data persisted locally in localStorage.
 */

(() => {
  'use strict';

  /* ==================== STORAGE KEYS & PAN-INDIA DIRECTORY ==================== */
  const STORAGE_KEYS = {
    complaints: 'grievanceiq_india_complaints_v1',
    recommendations: 'grievanceiq_india_recommendations_v1'
  };

  /* All 28 Indian States & 8 Union Territories with representative districts */
  const INDIA_STATES_DISTRICTS = {
    'Andhra Pradesh': ['Visakhapatnam', 'Vijayawada (NTR)', 'Guntur', 'Tirupati'],
    'Arunachal Pradesh': ['Itanagar', 'Tawang', 'Papum Pare', 'Pasighat'],
    'Assam': ['Kamrup Metropolitan (Guwahati)', 'Dibrugarh', 'Silchar (Cachar)', 'Jorhat'],
    'Bihar': ['Patna', 'Gaya', 'Muzaffarpur', 'Bhagalpur'],
    'Chhattisgarh': ['Raipur', 'Bilaspur', 'Durg', 'Korba'],
    'Goa': ['North Goa', 'South Goa'],
    'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot'],
    'Haryana': ['Gurugram', 'Faridabad', 'Panipat', 'Karnal'],
    'Himachal Pradesh': ['Shimla', 'Kangra', 'Mandi', 'Solan'],
    'Jharkhand': ['Ranchi', 'East Singhbhum (Jamshedpur)', 'Dhanbad', 'Bokaro'],
    'Karnataka': ['Bengaluru Urban', 'Mysuru', 'Mangaluru (Dakshina Kannada)', 'Hubballi-Dharwad'],
    'Kerala': ['Thiruvananthapuram', 'Ernakulam (Kochi)', 'Kozhikode', 'Thrissur'],
    'Madhya Pradesh': ['Bhopal', 'Indore', 'Jabalpur', 'Gwalior', 'Ujjain'],
    'Maharashtra': ['Mumbai Suburban', 'Pune', 'Nagpur', 'Nashik', 'Thane'],
    'Manipur': ['Imphal West', 'Imphal East', 'Thoubal', 'Churachandpur'],
    'Meghalaya': ['East Khasi Hills (Shillong)', 'West Garo Hills (Tura)', 'Ri-Bhoi'],
    'Mizoram': ['Aizawl', 'Lunglei', 'Champhai'],
    'Nagaland': ['Kohima', 'Dimapur', 'Mokokchung'],
    'Odisha': ['Khordha (Bhubaneswar)', 'Cuttack', 'Sambalpur', 'Ganjam'],
    'Punjab': ['Ludhiana', 'Amritsar', 'Jalandhar', 'SAS Nagar (Mohali)'],
    'Rajasthan': ['Jaipur', 'Udaipur', 'Jodhpur', 'Kota'],
    'Sikkim': ['Gangtok', 'Namchi', 'Gyalshing'],
    'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli'],
    'Telangana': ['Hyderabad', 'Rangareddy', 'Warangal', 'Nizamabad'],
    'Tripura': ['West Tripura (Agartala)', 'Gomati', 'Dhalai'],
    'Uttar Pradesh': ['Lucknow', 'Varanasi', 'Kanpur Nagar', 'Prayagraj', 'Agra'],
    'Uttarakhand': ['Dehradun', 'Haridwar', 'Nainital', 'Udham Singh Nagar'],
    'West Bengal': ['Kolkata', 'Howrah', 'North 24 Parganas', 'Darjeeling'],
    'Andaman & Nicobar Islands (UT)': ['South Andaman', 'North & Middle Andaman', 'Nicobar'],
    'Chandigarh (UT)': ['Chandigarh'],
    'Dadra & Nagar Haveli and Daman & Diu (UT)': ['Daman', 'Diu', 'Silvassa'],
    'Delhi (NCT)': ['New Delhi', 'South Delhi', 'North West Delhi', 'East Delhi'],
    'Jammu & Kashmir (UT)': ['Srinagar', 'Jammu', 'Anantnag', 'Baramulla'],
    'Ladakh (UT)': ['Leh', 'Kargil'],
    'Lakshadweep (UT)': ['Kavaratti', 'Agatti', 'Minicoy'],
    'Puducherry (UT)': ['Puducherry', 'Karaikal', 'Mahe', 'Yanam']
  };

  const ALL_STATES = Object.keys(INDIA_STATES_DISTRICTS);

  const CATEGORIES = [
    'Water Supply',
    'Electricity & Power',
    'Roads & Transport',
    'Sanitation & Drainage',
    'Healthcare & Hospitals',
    'Education & Schools',
    'Public Distribution (PDS)',
    'Revenue & Civic Records'
  ];

  const DEPARTMENTS = [
    'Water Supply & Jal Board',
    'State Electricity & Power DISCOM',
    'Public Works & Highways (PWD)',
    'Municipal Sanitation & Waste Mgmt',
    'Public Health & Hospitals Dept',
    'School & Higher Education Dept',
    'Food & Civil Supplies Dept',
    'Revenue & Urban Administration'
  ];

  const CATEGORY_TO_DEPT = {
    'Water Supply': 'Water Supply & Jal Board',
    'Electricity & Power': 'State Electricity & Power DISCOM',
    'Roads & Transport': 'Public Works & Highways (PWD)',
    'Sanitation & Drainage': 'Municipal Sanitation & Waste Mgmt',
    'Healthcare & Hospitals': 'Public Health & Hospitals Dept',
    'Education & Schools': 'School & Higher Education Dept',
    'Public Distribution (PDS)': 'Food & Civil Supplies Dept',
    'Revenue & Civic Records': 'Revenue & Urban Administration'
  };

  const PAGE_META = {
    dashboard: {
      title: 'Executive Dashboard',
      subtitle: 'Pan-India Citizen Grievance Intelligence & Repeat-Pattern Overview'
    },
    complaints: {
      title: 'Complaint Management',
      subtitle: 'Search, filter, inspect, and log synthetic citizen complaints across Indian States & UTs'
    },
    analyzer: {
      title: 'AI Complaint Analyzer (Simulated)',
      subtitle: 'Transparent bilingual (Hindi/English) keyword & rule-based classification prototype'
    },
    repeats: {
      title: 'Repeat Complaint Detection',
      subtitle: 'Automated grouping of recurring grievances by category, state, and district'
    },
    'root-cause': {
      title: 'Root Cause Intelligence',
      subtitle: 'Pattern-derived root-cause hypotheses requiring field officer validation'
    },
    recommendations: {
      title: 'Preventive Recommendations',
      subtitle: 'Actionable departmental interventions across Indian states with localStorage tracking'
    },
    districts: {
      title: 'State & District Analytics',
      subtitle: 'Synthetic state-wise and district-wise grievance volume, SLA, and repeat-share comparison'
    }
  };

  /* ==================== SYNTHETIC PAN-INDIA SEED DATA ==================== */
  const SEED_COMPLAINTS = [
    {
      id: 'IND-2026-1001',
      citizenName: 'Arvind Deshmukh',
      description: 'Frequent evening transformer tripping and voltage fluctuations in Kothrud residential feeder causing appliance damage.',
      locality: 'Kothrud Sector 4',
      category: 'Electricity & Power',
      department: 'State Electricity & Power DISCOM',
      state: 'Maharashtra',
      district: 'Pune',
      date: '2026-11-29',
      priority: 'High',
      status: 'Pending'
    },
    {
      id: 'IND-2026-1002',
      citizenName: 'Sneha Kulkarni',
      description: 'Streetlights non-functional and repeated feeder phase outage on Paud Road corridor for the past 9 days.',
      locality: 'Paud Road, Kothrud',
      category: 'Electricity & Power',
      department: 'State Electricity & Power DISCOM',
      state: 'Maharashtra',
      district: 'Pune',
      date: '2026-11-26',
      priority: 'High',
      status: 'In Progress'
    },
    {
      id: 'IND-2026-1003',
      citizenName: 'Rakesh Malhotra',
      description: 'वार्ड 18 मालवीय नगर में पिछले 5 दिनों से नल में गंदा और बदबूदार पानी आ रहा है तथा प्रेशर बहुत कम है।',
      locality: 'Malviya Nagar Block C',
      category: 'Water Supply',
      department: 'Water Supply & Jal Board',
      state: 'Delhi (NCT)',
      district: 'South Delhi',
      date: '2026-11-28',
      priority: 'High',
      status: 'Escalated'
    },
    {
      id: 'IND-2026-1004',
      citizenName: 'Pooja Bhatia',
      description: 'Contaminated drinking water and main distribution pipeline leakage near Saket J-Block park.',
      locality: 'Saket, J-Block',
      category: 'Water Supply',
      department: 'Water Supply & Jal Board',
      state: 'Delhi (NCT)',
      district: 'South Delhi',
      date: '2026-11-24',
      priority: 'High',
      status: 'Pending'
    },
    {
      id: 'IND-2026-1005',
      citizenName: 'Alok Tripathi',
      description: 'गोमती नगर विस्तार रोड पर गहरे गड्ढे बन गए हैं, मरम्मत के तीन सप्ताह बाद ही डामर फिर उखड़ गया।',
      locality: 'Gomti Nagar Extension',
      category: 'Roads & Transport',
      department: 'Public Works & Highways (PWD)',
      state: 'Uttar Pradesh',
      district: 'Lucknow',
      date: '2026-11-27',
      priority: 'High',
      status: 'Pending'
    },
    {
      id: 'IND-2026-1006',
      citizenName: 'Nandini Verma',
      description: 'Severe potholes and waterlogged damaged road surface near Shaheed Path service lane causing daily traffic bottlenecks.',
      locality: 'Shaheed Path Service Lane',
      category: 'Roads & Transport',
      department: 'Public Works & Highways (PWD)',
      state: 'Uttar Pradesh',
      district: 'Lucknow',
      date: '2026-11-21',
      priority: 'Medium',
      status: 'In Progress'
    },
    {
      id: 'IND-2026-1007',
      citizenName: 'Karthik Rao',
      description: 'Storm-water drain chokage and sewage overflow near Koramangala 4th Block junction after evening showers.',
      locality: 'Koramangala 4th Block',
      category: 'Sanitation & Drainage',
      department: 'Municipal Sanitation & Waste Mgmt',
      state: 'Karnataka',
      district: 'Bengaluru Urban',
      date: '2026-11-29',
      priority: 'High',
      status: 'Escalated'
    },
    {
      id: 'IND-2026-1008',
      citizenName: 'Divya Hegde',
      description: 'Irregular solid waste collection and overflowing community bins along Koramangala 80 Feet Road.',
      locality: 'Koramangala 80 Ft Road',
      category: 'Sanitation & Drainage',
      department: 'Municipal Sanitation & Waste Mgmt',
      state: 'Karnataka',
      district: 'Bengaluru Urban',
      date: '2026-11-23',
      priority: 'Medium',
      status: 'Pending'
    },
    {
      id: 'IND-2026-1009',
      citizenName: 'Ramesh Tiwari',
      description: 'वार्ड 14 कोटरा क्षेत्र में पाइपलाइन लीकेज के कारण पिछले 4 दिनों से पेयजल आपूर्ति बाधित है।',
      locality: 'Ward 14, Kotra',
      category: 'Water Supply',
      department: 'Water Supply & Jal Board',
      state: 'Madhya Pradesh',
      district: 'Bhopal',
      date: '2026-11-25',
      priority: 'High',
      status: 'Pending'
    },
    {
      id: 'IND-2026-1010',
      citizenName: 'Sunita Sharma',
      description: 'Low water pressure and intermittent tap contamination reported across Kolar Road Sector B.',
      locality: 'Kolar Road, Sector B',
      category: 'Water Supply',
      department: 'Water Supply & Jal Board',
      state: 'Madhya Pradesh',
      district: 'Bhopal',
      date: '2026-11-20',
      priority: 'Medium',
      status: 'Resolved'
    },
    {
      id: 'IND-2026-1011',
      citizenName: 'Mahendra Rathore',
      description: 'राजकीय उच्च माध्यमिक विद्यालय सांगानेर में गणित और विज्ञान शिक्षकों के पद रिक्त हैं तथा पेयजल टंकी खराब है।',
      locality: 'Sanganer Block',
      category: 'Education & Schools',
      department: 'School & Higher Education Dept',
      state: 'Rajasthan',
      district: 'Jaipur',
      date: '2026-11-27',
      priority: 'High',
      status: 'Pending'
    },
    {
      id: 'IND-2026-1012',
      citizenName: 'Kavita Meena',
      description: 'Delayed scholarship disbursement and broken classroom roof at Government Senior Secondary School, Sanganer.',
      locality: 'Sanganer Ward 11',
      category: 'Education & Schools',
      department: 'School & Higher Education Dept',
      state: 'Rajasthan',
      district: 'Jaipur',
      date: '2026-11-19',
      priority: 'Medium',
      status: 'In Progress'
    },
    {
      id: 'IND-2026-1013',
      citizenName: 'Subrata Chatterjee',
      description: 'Shortage of essential fever medicines and long OPD waiting queue at Behala Primary Health Centre.',
      locality: 'Behala Ward 128',
      category: 'Healthcare & Hospitals',
      department: 'Public Health & Hospitals Dept',
      state: 'West Bengal',
      district: 'Kolkata',
      date: '2026-11-28',
      priority: 'High',
      status: 'Pending'
    },
    {
      id: 'IND-2026-1014',
      citizenName: 'Ananya Sen',
      description: 'Diagnostic X-ray unit non-functional for 2 weeks at South Kolkata municipal health dispensary.',
      locality: 'Tollygunge Zone',
      category: 'Healthcare & Hospitals',
      department: 'Public Health & Hospitals Dept',
      state: 'West Bengal',
      district: 'Kolkata',
      date: '2026-11-18',
      priority: 'High',
      status: 'Resolved'
    },
    {
      id: 'IND-2026-1015',
      citizenName: 'Jignesh Patel',
      description: 'Repeated storm-water drain blockage and industrial effluent odor near Naroda GIDC residential boundary.',
      locality: 'Naroda Sector 2',
      category: 'Sanitation & Drainage',
      department: 'Municipal Sanitation & Waste Mgmt',
      state: 'Gujarat',
      district: 'Ahmedabad',
      date: '2026-11-26',
      priority: 'High',
      status: 'In Progress'
    },
    {
      id: 'IND-2026-1016',
      citizenName: 'Bhavna Shah',
      description: 'Missed door-to-door waste pickup and choked street gullies in Maninagar East.',
      locality: 'Maninagar East',
      category: 'Sanitation & Drainage',
      department: 'Municipal Sanitation & Waste Mgmt',
      state: 'Gujarat',
      district: 'Ahmedabad',
      date: '2026-11-16',
      priority: 'Medium',
      status: 'Resolved'
    },
    {
      id: 'IND-2026-1017',
      citizenName: 'Murugan Sundaram',
      description: 'Frequent transformer overload tripping and low evening voltage in Velachery TNHB Phase 2.',
      locality: 'Velachery Phase 2',
      category: 'Electricity & Power',
      department: 'State Electricity & Power DISCOM',
      state: 'Tamil Nadu',
      district: 'Chennai',
      date: '2026-11-25',
      priority: 'High',
      status: 'Pending'
    },
    {
      id: 'IND-2026-1018',
      citizenName: 'Lakshmi Narayanan',
      description: 'Damaged underground cable junction causing intermittent street blackout in Adyar Indira Nagar.',
      locality: 'Indira Nagar, Adyar',
      category: 'Electricity & Power',
      department: 'State Electricity & Power DISCOM',
      state: 'Tamil Nadu',
      district: 'Chennai',
      date: '2026-11-15',
      priority: 'Medium',
      status: 'Resolved'
    },
    {
      id: 'IND-2026-1019',
      citizenName: 'Rajeshwari Sahu',
      description: 'उचित मूल्य राशन दुकान पर बायोमेट्रिक ई-पॉस मशीन खराब होने से 6 दिनों से राशन गेहूं व चावल वितरण रुका है।',
      locality: 'Gomti Tehsil FPS 14',
      category: 'Public Distribution (PDS)',
      department: 'Food & Civil Supplies Dept',
      state: 'Uttar Pradesh',
      district: 'Varanasi',
      date: '2026-11-22',
      priority: 'High',
      status: 'Resolved'
    },
    {
      id: 'IND-2026-1020',
      citizenName: 'Pranav Joshi',
      description: 'Delay in property mutation and digital land record correction pending beyond 40 days at tehsil office.',
      locality: 'Andheri West Taluka',
      category: 'Revenue & Civic Records',
      department: 'Revenue & Urban Administration',
      state: 'Maharashtra',
      district: 'Mumbai Suburban',
      date: '2026-11-14',
      priority: 'Medium',
      status: 'In Progress'
    },
    {
      id: 'IND-2026-1021',
      citizenName: 'Deepak Patidar',
      description: 'विजय नगर चौराहे के पास नाली जाम होने से सड़क पर गंदा पानी भर रहा है और मच्छर बढ़ रहे हैं।',
      locality: 'Vijay Nagar, Ward 37',
      category: 'Sanitation & Drainage',
      department: 'Municipal Sanitation & Waste Mgmt',
      state: 'Madhya Pradesh',
      district: 'Indore',
      date: '2026-11-28',
      priority: 'High',
      status: 'Escalated'
    },
    {
      id: 'IND-2026-1022',
      citizenName: 'Harpreet Kaur',
      description: 'Primary school midday meal kitchen shed roof damaged and drinking water RO unit out of order.',
      locality: 'Model Town Ward 9',
      category: 'Education & Schools',
      department: 'School & Higher Education Dept',
      state: 'Punjab',
      district: 'Ludhiana',
      date: '2026-11-23',
      priority: 'Medium',
      status: 'Pending'
    },
    {
      id: 'IND-2026-1023',
      citizenName: 'Srinivas Reddy',
      description: 'Deep potholes on Jubilee Hills Road No 36 link stretch causing two-wheeler skids during peak hours.',
      locality: 'Jubilee Hills, Road 36',
      category: 'Roads & Transport',
      department: 'Public Works & Highways (PWD)',
      state: 'Telangana',
      district: 'Hyderabad',
      date: '2026-11-24',
      priority: 'High',
      status: 'Resolved'
    },
    {
      id: 'IND-2026-1024',
      citizenName: 'Meera Nair',
      description: 'Shortage of pediatric fever syrup and delayed lab test reporting at Ernakulam Taluk hospital.',
      locality: 'Edappally North',
      category: 'Healthcare & Hospitals',
      department: 'Public Health & Hospitals Dept',
      state: 'Kerala',
      district: 'Ernakulam (Kochi)',
      date: '2026-11-27',
      priority: 'High',
      status: 'In Progress'
    }
  ];

  const ROOT_CAUSE_CLUSTERS = [
    {
      id: 'RC-DL-01',
      title: 'South Delhi Water Pipeline Cross-Contamination Cluster',
      state: 'Delhi (NCT)',
      district: 'South Delhi',
      category: 'Water Supply',
      department: 'Water Supply & Jal Board',
      severity: 'High',
      hypothesis: 'Aging metallic distribution lines running alongside unlined storm/sewer conduits in Malviya Nagar & Saket may experience negative-pressure suction contamination during intermittent supply hours.',
      evidence: [
        'Multiple complaints in South Delhi citing muddy/foul-smelling tap water and low pressure.',
        'Recurring bilingual tokens: "गंदा पानी", "contaminated", "leakage", "कम प्रेशर".',
        'Complaints spike immediately during morning supply valve transitions.'
      ]
    },
    {
      id: 'RC-MH-02',
      title: 'Pune Distribution Transformer Evening Overload',
      state: 'Maharashtra',
      district: 'Pune',
      category: 'Electricity & Power',
      department: 'State Electricity & Power DISCOM',
      severity: 'High',
      hypothesis: 'Unbalanced phase loading on 11 kV urban feeders in Kothrud–Paud Road during 7–11 PM peak domestic AC/EV load may be triggering thermal DTR tripping.',
      evidence: [
        'Clustered evening outage and streetlight fault logs on adjacent Kothrud feeders.',
        'Repeated fuse replacements without phase load redistribution.'
      ]
    },
    {
      id: 'RC-UP-03',
      title: 'Lucknow Arterial Road Premature Asphalt Stripping',
      state: 'Uttar Pradesh',
      district: 'Lucknow',
      category: 'Roads & Transport',
      department: 'Public Works & Highways (PWD)',
      severity: 'High',
      hypothesis: 'Cold-mix spot patching without sub-base compaction and clogged shoulder drainage along Gomti Nagar–Shaheed Path corridors may be failing within 3–4 weeks.',
      evidence: [
        'Citizens explicitly report resurfaced potholes reopening within a month ("मरम्मत के तीन सप्ताह बाद ही डामर फिर उखड़ गया").',
        'Standing water along service lanes accelerates binder stripping.'
      ]
    },
    {
      id: 'RC-KA-04',
      title: 'Bengaluru Urban Storm-Drain Chokage & Waste Spillover',
      state: 'Karnataka',
      district: 'Bengaluru Urban',
      category: 'Sanitation & Drainage',
      department: 'Municipal Sanitation & Waste Mgmt',
      severity: 'High',
      hypothesis: 'Silt and single-use plastic accumulation at primary junction chambers in Koramangala may be throttling downstream flow and causing simultaneous waste pickup delays.',
      evidence: [
        'Linked complaints reporting both drain overflow and missed solid-waste collection.',
        'Surface clearing without trunk-line desilting fails to prevent repeat flooding.'
      ]
    },
    {
      id: 'RC-RJ-05',
      title: 'Jaipur Block School Infrastructure & Teacher Vacancy Gap',
      state: 'Rajasthan',
      district: 'Jaipur',
      category: 'Education & Schools',
      department: 'School & Higher Education Dept',
      severity: 'Medium',
      hypothesis: 'Fragmented maintenance budgets and delayed subject-teacher rationalization in peri-urban Sanganer blocks may be leaving STEM classrooms understaffed and utilities unrepaired.',
      evidence: [
        'Multiple Sanganer complaints citing vacant teacher posts, roof leaks, and non-functional drinking water units.',
        'Scholarship processing queues correlate with incomplete school MIS verification.'
      ]
    },
    {
      id: 'RC-WB-06',
      title: 'Kolkata Dispensary Essential Drug & Diagnostic Uptime Gap',
      state: 'West Bengal',
      district: 'Kolkata',
      category: 'Healthcare & Hospitals',
      department: 'Public Health & Hospitals Dept',
      severity: 'High',
      hypothesis: 'Manual monthly indent cycles and single-vendor AMC delays for diagnostic equipment at ward-level clinics may be causing recurring stockouts and OPD bottlenecks.',
      evidence: [
        'Complaints across Behala & Tollygunge reporting antipyretic stockouts and 2-week X-ray downtime.',
        'Lack of automated threshold reorder alerts at PHC pharmacy stores.'
      ]
    }
  ];

  const SEED_RECOMMENDATIONS = [
    {
      id: 'REC-01',
      clusterId: 'RC-DL-01',
      title: 'Acoustic Leak Detection & Positive-Pressure Valve Audit',
      department: 'Water Supply & Jal Board',
      state: 'Delhi (NCT)',
      district: 'South Delhi',
      impact: 'Prevents ~35% repeat water contamination tickets',
      description: 'Inspect parallel sewer-water crossings in Malviya Nagar and Saket with residual chlorine spot testing before morning supply release.',
      status: 'Pending Review',
      updatedAt: null
    },
    {
      id: 'REC-02',
      clusterId: 'RC-MH-02',
      title: '11 kV Feeder Phase Balancing & Smart MCCB Upgrade',
      department: 'State Electricity & Power DISCOM',
      state: 'Maharashtra',
      district: 'Pune',
      impact: 'Reduces evening DTR tripping incidents in Kothrud',
      description: 'Rebalance single-phase domestic loads across three phases on Paud Road feeders and upgrade aging distribution box relays.',
      status: 'Accepted',
      updatedAt: '2026-11-28'
    },
    {
      id: 'REC-03',
      clusterId: 'RC-UP-03',
      title: 'Hot-Mix Milling & Shoulder Drain Clearing (Gomti Nagar Corridor)',
      department: 'Public Works & Highways (PWD)',
      state: 'Uttar Pradesh',
      district: 'Lucknow',
      impact: 'Eliminates 30-day repeat pothole reopenings',
      description: 'Mandate WBM sub-base compaction, shoulder drain clearing, and hot-mix overlay instead of temporary cold patching.',
      status: 'Pending Review',
      updatedAt: null
    },
    {
      id: 'REC-04',
      clusterId: 'RC-KA-04',
      title: 'Pre-Rain Mechanical Desilting of Arterial Storm Junctions',
      department: 'Municipal Sanitation & Waste Mgmt',
      state: 'Karnataka',
      district: 'Bengaluru Urban',
      impact: 'Cuts recurring drain overflow & waste backlog',
      description: 'Deploy suction-cum-jetting units to Koramangala junction traps with geotagged clearance verification.',
      status: 'Pending Review',
      updatedAt: null
    },
    {
      id: 'REC-05',
      clusterId: 'RC-RJ-05',
      title: 'District Teacher Rationalization & Composite School Repair Grant',
      department: 'School & Higher Education Dept',
      state: 'Rajasthan',
      district: 'Jaipur',
      impact: 'Closes STEM staffing and drinking-water gaps',
      description: 'Trigger temporary cluster-teacher deployment for Sanganer schools and release emergency minor-works funds for RO/roof repairs.',
      status: 'Pending Review',
      updatedAt: null
    },
    {
      id: 'REC-06',
      clusterId: 'RC-WB-06',
      title: 'Automated PHC Essential Drug Buffer & 48-Hr Diagnostic SLA',
      department: 'Public Health & Hospitals Dept',
      state: 'West Bengal',
      district: 'Kolkata',
      impact: 'Restores primary clinic medicine & X-ray uptime',
      description: 'Enforce minimum 14-day buffer stock reorder triggers at urban PHCs and penalty-backed 48-hour biomedical repair SLAs.',
      status: 'Completed',
      updatedAt: '2026-11-26'
    }
  ];

  /* Synthetic State-level & District-level baseline benchmarks (Demo Data) */
  const STATE_BASELINES = [
    { state: 'Maharashtra', baseTotal: 412, baseResolved: 332, repeatPct: 22, topCategory: 'Electricity & Power', avgDays: 4.4 },
    { state: 'Uttar Pradesh', baseTotal: 468, baseResolved: 356, repeatPct: 26, topCategory: 'Roads & Transport', avgDays: 5.8 },
    { state: 'Madhya Pradesh', baseTotal: 325, baseResolved: 254, repeatPct: 23, topCategory: 'Water Supply', avgDays: 4.9 },
    { state: 'Karnataka', baseTotal: 344, baseResolved: 282, repeatPct: 20, topCategory: 'Sanitation & Drainage', avgDays: 4.2 },
    { state: 'Delhi (NCT)', baseTotal: 298, baseResolved: 235, repeatPct: 24, topCategory: 'Water Supply', avgDays: 4.5 },
    { state: 'Rajasthan', baseTotal: 276, baseResolved: 210, repeatPct: 21, topCategory: 'Education & Schools', avgDays: 5.3 },
    { state: 'Gujarat', baseTotal: 264, baseResolved: 222, repeatPct: 17, topCategory: 'Sanitation & Drainage', avgDays: 3.9 },
    { state: 'Tamil Nadu', baseTotal: 289, baseResolved: 243, repeatPct: 18, topCategory: 'Electricity & Power', avgDays: 4.0 },
    { state: 'West Bengal', baseTotal: 252, baseResolved: 191, repeatPct: 23, topCategory: 'Healthcare & Hospitals', avgDays: 5.5 },
    { state: 'Telangana', baseTotal: 214, baseResolved: 176, repeatPct: 19, topCategory: 'Roads & Transport', avgDays: 4.3 },
    { state: 'Kerala', baseTotal: 196, baseResolved: 168, repeatPct: 15, topCategory: 'Healthcare & Hospitals', avgDays: 3.7 },
    { state: 'Punjab', baseTotal: 184, baseResolved: 144, repeatPct: 20, topCategory: 'Education & Schools', avgDays: 4.8 }
  ];

  const DISTRICT_BASELINES = [
    { state: 'Maharashtra', district: 'Pune', baseTotal: 198, baseResolved: 160, repeatPct: 23, topCategory: 'Electricity & Power', avgDays: 4.3 },
    { state: 'Maharashtra', district: 'Mumbai Suburban', baseTotal: 214, baseResolved: 172, repeatPct: 21, topCategory: 'Revenue & Civic Records', avgDays: 4.5 },
    { state: 'Uttar Pradesh', district: 'Lucknow', baseTotal: 254, baseResolved: 194, repeatPct: 27, topCategory: 'Roads & Transport', avgDays: 5.7 },
    { state: 'Uttar Pradesh', district: 'Varanasi', baseTotal: 214, baseResolved: 162, repeatPct: 25, topCategory: 'Public Distribution (PDS)', avgDays: 5.9 },
    { state: 'Madhya Pradesh', district: 'Bhopal', baseTotal: 168, baseResolved: 132, repeatPct: 24, topCategory: 'Water Supply', avgDays: 4.8 },
    { state: 'Madhya Pradesh', district: 'Indore', baseTotal: 157, baseResolved: 122, repeatPct: 22, topCategory: 'Sanitation & Drainage', avgDays: 5.0 },
    { state: 'Karnataka', district: 'Bengaluru Urban', baseTotal: 242, baseResolved: 196, repeatPct: 22, topCategory: 'Sanitation & Drainage', avgDays: 4.4 },
    { state: 'Karnataka', district: 'Mysuru', baseTotal: 102, baseResolved: 86, repeatPct: 15, topCategory: 'Water Supply', avgDays: 3.7 },
    { state: 'Delhi (NCT)', district: 'South Delhi', baseTotal: 164, baseResolved: 129, repeatPct: 25, topCategory: 'Water Supply', avgDays: 4.6 },
    { state: 'Delhi (NCT)', district: 'New Delhi', baseTotal: 134, baseResolved: 106, repeatPct: 22, topCategory: 'Sanitation & Drainage', avgDays: 4.3 },
    { state: 'Rajasthan', district: 'Jaipur', baseTotal: 178, baseResolved: 134, repeatPct: 22, topCategory: 'Education & Schools', avgDays: 5.2 },
    { state: 'Rajasthan', district: 'Udaipur', baseTotal: 98, baseResolved: 76, repeatPct: 19, topCategory: 'Water Supply', avgDays: 5.4 },
    { state: 'Gujarat', district: 'Ahmedabad', baseTotal: 158, baseResolved: 132, repeatPct: 18, topCategory: 'Sanitation & Drainage', avgDays: 4.0 },
    { state: 'Gujarat', district: 'Surat', baseTotal: 106, baseResolved: 90, repeatPct: 16, topCategory: 'Water Supply', avgDays: 3.8 },
    { state: 'Tamil Nadu', district: 'Chennai', baseTotal: 186, baseResolved: 155, repeatPct: 19, topCategory: 'Electricity & Power', avgDays: 4.1 },
    { state: 'Tamil Nadu', district: 'Coimbatore', baseTotal: 103, baseResolved: 88, repeatPct: 16, topCategory: 'Roads & Transport', avgDays: 3.9 },
    { state: 'West Bengal', district: 'Kolkata', baseTotal: 168, baseResolved: 128, repeatPct: 24, topCategory: 'Healthcare & Hospitals', avgDays: 5.4 },
    { state: 'West Bengal', district: 'Howrah', baseTotal: 84, baseResolved: 63, repeatPct: 21, topCategory: 'Sanitation & Drainage', avgDays: 5.7 },
    { state: 'Telangana', district: 'Hyderabad', baseTotal: 214, baseResolved: 176, repeatPct: 19, topCategory: 'Roads & Transport', avgDays: 4.3 },
    { state: 'Kerala', district: 'Ernakulam (Kochi)', baseTotal: 196, baseResolved: 168, repeatPct: 15, topCategory: 'Healthcare & Hospitals', avgDays: 3.7 },
    { state: 'Punjab', district: 'Ludhiana', baseTotal: 184, baseResolved: 144, repeatPct: 20, topCategory: 'Education & Schools', avgDays: 4.8 }
  ];

  const MONTHLY_TREND_BASE = {
    labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
    total: [2480, 2710, 3040, 2890, 3120, 3360],
    resolved: [2010, 2190, 2410, 2380, 2590, 2740]
  };

  /* Transparent Bilingual Keyword Rules (Hindi Devanagari + Hinglish + English) */
  const CLASSIFIER_RULES = [
    {
      category: 'Water Supply',
      department: 'Water Supply & Jal Board',
      keywords: [
        'water', 'pipeline', 'leakage', 'leak', 'tap', 'drinking', 'borewell', 'handpump', 'pressure', 'contaminated', 'tanker', 'supply', 'ro unit',
        'पानी', 'पेयजल', 'नल', 'पाइपलाइन', 'लीकेज', 'गंदा', 'मटमैला', 'हैंडपंप', 'बोरवेल', 'टैंकर', 'प्रेशर', 'टंकी',
        'paani', 'pani', 'nal', 'handpump', 'peene'
      ]
    },
    {
      category: 'Electricity & Power',
      department: 'State Electricity & Power DISCOM',
      keywords: [
        'electricity', 'power', 'transformer', 'voltage', 'streetlight', 'street light', 'outage', 'feeder', 'wire', 'pole', 'meter', 'tripping', 'blackout', 'cable',
        'बिजली', 'विद्युत', 'ट्रांसफार्मर', 'वोल्टेज', 'स्ट्रीटलाइट', 'लाइट', 'खंभा', 'तार', 'कटौती', 'चिंगारी', 'अंधेरा', 'मीटर',
        'bijli', 'light', 'transformer', 'khamba', 'current'
      ]
    },
    {
      category: 'Roads & Transport',
      department: 'Public Works & Highways (PWD)',
      keywords: [
        'road', 'pothole', 'potholes', 'bridge', 'culvert', 'asphalt', 'highway', 'traffic', 'footpath', 'speedbreaker', 'lane', 'skid',
        'सड़क', 'गड्ढे', 'गड्ढा', 'पुल', 'मरम्मत', 'डामर', 'रास्ता', 'मार्ग', 'उखड़', 'यातायात',
        'sadak', 'gaddhe', 'gaddha', 'pul', 'marammat'
      ]
    },
    {
      category: 'Sanitation & Drainage',
      department: 'Municipal Sanitation & Waste Mgmt',
      keywords: [
        'drain', 'drainage', 'sewer', 'sewage', 'garbage', 'waste', 'dustbin', 'cleanliness', 'overflow', 'chokage', 'mosquito', 'sanitation', 'effluent', 'gullies',
        'नाली', 'नालियों', 'सीवर', 'कचरा', 'सफाई', 'गंदगी', 'बदबू', 'मच्छर', 'ओवरफ्लो', 'जाम', 'स्वच्छता',
        'naali', 'nali', 'kachra', 'safai', 'sewer', 'gandagi'
      ]
    },
    {
      category: 'Healthcare & Hospitals',
      department: 'Public Health & Hospitals Dept',
      keywords: [
        'hospital', 'doctor', 'medicine', 'clinic', 'phc', 'ambulance', 'opd', 'health', 'patient', 'x-ray', 'dispensary', 'lab', 'syrup',
        'अस्पताल', 'डॉक्टर', 'दवाई', 'दवा', 'चिकित्सा', 'एम्बुलेंस', 'मरीज', 'स्वास्थ्य', 'इलाज', 'डिस्पेंसरी',
        'aspataal', 'hospital', 'dawai', 'doctor', 'marij'
      ]
    },
    {
      category: 'Education & Schools',
      department: 'School & Higher Education Dept',
      keywords: [
        'school', 'teacher', 'classroom', 'scholarship', 'midday meal', 'mid-day', 'student', 'college', 'books', 'exam', 'hostel', 'principal',
        'स्कूल', 'विद्यालय', 'शिक्षक', 'अध्यापक', 'छात्रवृत्ति', 'मध्याह्न भोजन', 'कक्षा', 'छात्र', 'किताबें', 'परीक्षा',
        'school', 'shikshak', 'padhai', 'vidyalaya', 'scholarship'
      ]
    },
    {
      category: 'Public Distribution (PDS)',
      department: 'Food & Civil Supplies Dept',
      keywords: [
        'ration', 'pds', 'wheat', 'rice', 'biometric', 'fair price', 'epos', 'dealer', 'food', 'ration card',
        'राशन', 'गेहूं', 'चावल', 'कोटा', 'दुकान', 'बायोमेट्रिक', 'उचित मूल्य', 'अनाज',
        'rashan', 'ration', 'gehun', 'chawal', 'dukan'
      ]
    },
    {
      category: 'Revenue & Civic Records',
      department: 'Revenue & Urban Administration',
      keywords: [
        'land', 'khasra', 'khatauni', 'mutation', 'namantaran', 'patwari', 'tehsil', 'taluka', 'registry', 'certificate', 'property', 'record',
        'खसरा', 'खतौनी', 'नामांतरण', 'पटवारी', 'तहसील', 'जमीन', 'सीमांकन', 'प्रमाणपत्र', 'राजस्व',
        'khasra', 'patwari', 'tehsil', 'jamin', 'namantaran'
      ]
    }
  ];

  const ANALYZER_SAMPLES = {
    'hindi-water': {
      state: 'Delhi (NCT)',
      district: 'South Delhi',
      text: 'मालवीय नगर वार्ड 18 में पिछले 5 दिनों से नल में बहुत गंदा और बदबूदार पानी आ रहा है। पाइपलाइन लीकेज के कारण प्रेशर भी बहुत कम है।'
    },
    'eng-power': {
      state: 'Maharashtra',
      district: 'Pune',
      text: 'The 11kV distribution transformer in Kothrud Sector 4 keeps tripping every evening due to overload and low voltage fluctuation. Streetlights on the main road are also off.'
    },
    'hindi-road': {
      state: 'Uttar Pradesh',
      district: 'Lucknow',
      text: 'गोमती नगर विस्तार मुख्य सड़क पर गहरे गड्ढे हो गए हैं और मरम्मत के बाद डामर फिर उखड़ गया है। तुरंत सड़क मरम्मत की आवश्यकता है।'
    },
    'eng-sanitation': {
      state: 'Karnataka',
      district: 'Bengaluru Urban',
      text: 'Heavy sewage overflow from choked storm-water drain near Koramangala 4th Block. Solid waste collection van has not visited for three days causing foul smell and mosquitoes.'
    },
    'hindi-edu': {
      state: 'Rajasthan',
      district: 'Jaipur',
      text: 'सांगानेर राजकीय विद्यालय में गणित और विज्ञान के शिक्षक नहीं हैं, कक्षा की छत टपक रही है और छात्रवृत्ति भुगतान भी रुका हुआ है।'
    },
    'eng-health': {
      state: 'West Bengal',
      district: 'Kolkata',
      text: 'Essential fever medicine stockout and 2-week diagnostic X-ray breakdown at Behala Primary Health Centre causing severe OPD queues.'
    }
  };

  /* ==================== APPLICATION STATE ==================== */
  const state = {
    complaints: [],
    recommendations: [],
    activePage: 'dashboard',
    dashboardScope: { state: '', district: '' },
    selectedComplaintId: null,
    lastAnalysis: null,
    charts: {
      monthlyTrend: null,
      categoryDoughnut: null,
      departmentBar: null,
      stateVolume: null,
      stateResolution: null,
      districtVolume: null
    }
  };

  /* ==================== HELPERS ==================== */
  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3400);
  }

  function statusTagClass(status) {
    switch (status) {
      case 'Resolved':
      case 'Completed':
        return 'tag-green';
      case 'Accepted':
      case 'In Progress':
        return 'tag-blue';
      case 'Escalated':
      case 'Rejected':
        return 'tag-red';
      default:
        return 'tag-amber';
    }
  }

  function priorityTagClass(priority) {
    if (priority === 'High') return 'tag-red';
    if (priority === 'Medium') return 'tag-amber';
    return 'tag-neutral';
  }

  function cloneData(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getDistrictsForState(selectedState) {
    if (selectedState && INDIA_STATES_DISTRICTS[selectedState]) {
      return INDIA_STATES_DISTRICTS[selectedState];
    }
    const set = new Set();
    Object.values(INDIA_STATES_DISTRICTS).forEach((arr) => arr.forEach((d) => set.add(d)));
    state.complaints.forEach((c) => {
      if (!selectedState || c.state === selectedState) set.add(c.district);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }

  /* ==================== STORAGE MANAGEMENT ==================== */
  function loadState() {
    try {
      const savedComplaints = localStorage.getItem(STORAGE_KEYS.complaints);
      state.complaints = savedComplaints ? JSON.parse(savedComplaints) : cloneData(SEED_COMPLAINTS);
      if (!Array.isArray(state.complaints) || state.complaints.length === 0) {
        state.complaints = cloneData(SEED_COMPLAINTS);
      }
    } catch {
      state.complaints = cloneData(SEED_COMPLAINTS);
    }

    try {
      const savedRecs = localStorage.getItem(STORAGE_KEYS.recommendations);
      state.recommendations = savedRecs ? JSON.parse(savedRecs) : cloneData(SEED_RECOMMENDATIONS);
      if (!Array.isArray(state.recommendations) || state.recommendations.length === 0) {
        state.recommendations = cloneData(SEED_RECOMMENDATIONS);
      }
    } catch {
      state.recommendations = cloneData(SEED_RECOMMENDATIONS);
    }
  }

  function saveComplaints() {
    try {
      localStorage.setItem(STORAGE_KEYS.complaints, JSON.stringify(state.complaints));
    } catch {
      // Ignore storage quota errors
    }
  }

  function saveRecommendations() {
    try {
      localStorage.setItem(STORAGE_KEYS.recommendations, JSON.stringify(state.recommendations));
    } catch {
      // Ignore storage quota errors
    }
  }

  /* ==================== REPEAT DETECTION ENGINE ==================== */
  function computeRepeatPatterns(complaints) {
    const groups = new Map();
    for (const item of complaints) {
      const key = `${item.category}__${item.state}__${item.district}`;
      if (!groups.has(key)) {
        groups.set(key, {
          key,
          category: item.category,
          state: item.state,
          district: item.district,
          department: item.department,
          items: []
        });
      }
      groups.get(key).items.push(item);
    }

    const patterns = Array.from(groups.values())
      .filter((g) => g.items.length >= 2)
      .sort((a, b) => b.items.length - a.items.length);

    const repeatIdSet = new Set();
    patterns.forEach((p) => p.items.forEach((c) => repeatIdSet.add(c.id)));
    return { patterns, repeatIdSet };
  }

  /* ==================== TRANSPARENT RULE-BASED ANALYZER ==================== */
  function analyzeComplaintText(text, stateHint = '', districtHint = '') {
    const normalized = text.toLowerCase().trim();
    const hasDevanagari = /[\u0900-\u097F]/.test(text);
    const hasLatin = /[a-zA-Z]/.test(text);
    const language = hasDevanagari && hasLatin
      ? 'Bilingual (Hindi + English)'
      : hasDevanagari
        ? 'Hindi (Devanagari)'
        : 'English / Hinglish';

    const scores = CLASSIFIER_RULES.map((rule) => {
      const matched = [];
      for (const kw of rule.keywords) {
        if (normalized.includes(kw.toLowerCase())) {
          matched.push(kw);
        }
      }
      return {
        rule,
        matched: Array.from(new Set(matched)),
        score: matched.length
      };
    }).sort((a, b) => b.score - a.score);

    const top = scores[0];
    let category = 'General Civic Grievance';
    let department = 'State / District Grievance Cell';
    let keywords = [];
    let confidence = 42;
    let explanation = 'No specific domain keyword matched strongly; routed to general grievance triage desk.';

    if (top && top.score > 0) {
      category = top.rule.category;
      department = top.rule.department;
      keywords = top.matched.slice(0, 8);
      confidence = Math.min(96, 58 + top.score * 9 + (text.length > 60 ? 6 : 0));
      explanation = `Matched ${top.score} domain keyword(s) [${keywords.join(', ')}] mapping to "${category}" under "${department}".`;
    }

    const urgencyTerms = [
      'urgent', 'emergency', 'accident', 'contaminated', 'stockout', 'breakdown', 'overflow', 'days',
      'गंदा', 'चिंगारी', 'बाधित', 'दुर्घटना', 'खराब', 'दिनों', 'तुरंत', 'टपक'
    ];
    const urgentHits = urgencyTerms.filter((t) => normalized.includes(t));
    const priority = urgentHits.length >= 2 ? 'High' : urgentHits.length === 1 || (top && top.score >= 3) ? 'Medium' : 'Low';

    const repeatMatches = state.complaints.filter((c) => {
      const catMatch = c.category === category;
      const stateMatch = stateHint ? c.state === stateHint : true;
      const distMatch = districtHint ? c.district === districtHint : true;
      return catMatch && stateMatch && distMatch;
    });

    return {
      category,
      department,
      confidence,
      priority,
      language,
      keywords,
      explanation,
      repeatMatches
    };
  }

  /* ==================== DROPDOWN POPULATION & CASCADING ==================== */
  function populateSelect(id, options, defaultLabel) {
    const el = document.getElementById(id);
    if (!el) return;
    const prev = el.value;
    el.innerHTML = `<option value="">${escapeHtml(defaultLabel)}</option>` +
      options.map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`).join('');
    if (options.includes(prev)) el.value = prev;
  }

  function populateAllDropdowns() {
    const stateSelects = [
      ['dashboardStateFilter', 'All States & UTs (Pan-India)'],
      ['filterState', 'All States & UTs'],
      ['analyzerState', 'Any State / UT'],
      ['repeatFilterState', 'All States & UTs'],
      ['recStateFilter', 'All States & UTs'],
      ['analyticsStateFilter', 'All Monitored States (Pan-India)'],
      ['newState', 'Select State / UT...']
    ];
    stateSelects.forEach(([id, label]) => populateSelect(id, ALL_STATES, label));

    syncDistrictDropdown('dashboardStateFilter', 'dashboardDistrictFilter', 'All Districts');
    syncDistrictDropdown('filterState', 'filterDistrict', 'All Districts');
    syncDistrictDropdown('analyzerState', 'analyzerDistrict', 'Any District');
    syncDistrictDropdown('repeatFilterState', 'repeatFilterDistrict', 'All Districts');
    syncNewDistrictDatalist();

    populateSelect('filterCategory', CATEGORIES, 'All Categories');
    populateSelect('repeatFilterCategory', CATEGORIES, 'All Categories');
    populateSelect('newCategory', CATEGORIES, 'Select Category...');
    populateSelect('newDepartment', DEPARTMENTS, 'Select Department...');
  }

  function syncDistrictDropdown(stateSelectId, districtSelectId, defaultLabel) {
    const selectedState = document.getElementById(stateSelectId)?.value || '';
    const districts = getDistrictsForState(selectedState);
    populateSelect(districtSelectId, districts, defaultLabel);
  }

  function syncNewDistrictDatalist() {
    const selectedState = document.getElementById('newState')?.value || '';
    const datalist = document.getElementById('newDistrictList');
    if (!datalist) return;
    const districts = getDistrictsForState(selectedState);
    datalist.innerHTML = districts.map((d) => `<option value="${escapeHtml(d)}"></option>`).join('');
  }

  /* ==================== NAVIGATION (NO PAGE RELOAD) ==================== */
  function navigateTo(pageKey) {
    if (!PAGE_META[pageKey]) return;
    state.activePage = pageKey;

    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.page === pageKey);
    });

    document.querySelectorAll('.page-section').forEach((sec) => {
      const isActive = sec.id === `page-${pageKey}`;
      sec.hidden = !isActive;
      sec.classList.toggle('active', isActive);
    });

    document.getElementById('pageTitle').textContent = PAGE_META[pageKey].title;
    document.getElementById('pageSubtitle').textContent = PAGE_META[pageKey].subtitle;
    closeMobileSidebar();
    renderActiveSection(pageKey);
  }

  function openMobileSidebar() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebarOverlay').classList.add('open');
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('open');
  }

  function updateSidebarCounts() {
    const { patterns } = computeRepeatPatterns(state.complaints);
    const compBadge = document.getElementById('navComplaintCount');
    const repBadge = document.getElementById('navRepeatCount');
    if (compBadge) compBadge.textContent = String(state.complaints.length);
    if (repBadge) repBadge.textContent = String(patterns.length);
  }

  function renderActiveSection(pageKey) {
    updateSidebarCounts();
    if (pageKey === 'dashboard') renderDashboard();
    else if (pageKey === 'complaints') renderComplaintsTable();
    else if (pageKey === 'repeats') renderRepeatDetection();
    else if (pageKey === 'root-cause') renderRootCause();
    else if (pageKey === 'recommendations') renderRecommendations();
    else if (pageKey === 'districts') renderStateDistrictAnalytics();
    refreshIcons();
  }

  function destroyChart(key) {
    if (state.charts[key]) {
      state.charts[key].destroy();
      state.charts[key] = null;
    }
  }

  /* ==================== 1. DASHBOARD RENDERING (SCOPED BY STATE & DISTRICT) ==================== */
  function getDashboardScopedComplaints() {
    const { state: st, district: dist } = state.dashboardScope;
    return state.complaints.filter((c) => {
      if (st && c.state !== st) return false;
      if (dist && c.district !== dist) return false;
      return true;
    });
  }

  function renderDashboard() {
    const scoped = getDashboardScopedComplaints();
    const { state: st, district: dist } = state.dashboardScope;

    const scopeLabel = dist && st
      ? `${dist}, ${st}`
      : dist
        ? dist
        : st
          ? `${st} (All Districts)`
          : 'All States & Union Territories (Pan-India)';

    document.getElementById('dashboardScopeBadge').textContent = scopeLabel;
    document.getElementById('trendChartSubtitle').textContent =
      `Synthetic monthly intake vs resolution trajectory (${scopeLabel})`;
    document.getElementById('trendScopeTag').textContent = st || 'Pan-India Demo';

    const total = scoped.length;
    const resolved = scoped.filter((c) => c.status === 'Resolved').length;
    const pending = total - resolved;
    const { patterns, repeatIdSet } = computeRepeatPatterns(scoped);
    const repeatCount = repeatIdSet.size;
    const rate = total ? Math.round((resolved / total) * 100) : 0;

    document.getElementById('kpiTotal').textContent = String(total);
    document.getElementById('kpiTotalMeta').textContent = st ? `Records in ${scopeLabel}` : 'Across Pan-India demo records';
    document.getElementById('kpiResolved').textContent = String(resolved);
    document.getElementById('kpiResolvedRate').textContent = `${rate}% resolution rate (demo)`;
    document.getElementById('kpiPending').textContent = String(pending);
    document.getElementById('kpiRepeat').textContent = String(repeatCount);
    document.getElementById('kpiRepeatMeta').textContent = `Across ${patterns.length} recurring cluster(s)`;

    // Recent Complaints Table
    const recent = [...scoped].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
    const recentBody = document.getElementById('dashboardRecentTableBody');

    if (recent.length === 0) {
      recentBody.innerHTML = `
        <tr>
          <td colspan="8" style="text-align:center; padding:1.75rem; color:#64748b;">
            No synthetic complaints logged yet for <strong>${escapeHtml(scopeLabel)}</strong>. Click <strong>Log Complaint</strong> to add a demo record for this jurisdiction.
          </td>
        </tr>
      `;
    } else {
      recentBody.innerHTML = recent.map((c) => `
        <tr>
          <td><span class="complaint-id-pill">${escapeHtml(c.id)}</span></td>
          <td class="desc-cell">
            <div class="desc-main">${escapeHtml(c.description)}</div>
            <div class="desc-sub">${escapeHtml(c.locality)}</div>
          </td>
          <td>${escapeHtml(c.category)}</td>
          <td>${escapeHtml(c.state)}</td>
          <td>${escapeHtml(c.district)}</td>
          <td>${escapeHtml(c.date)}</td>
          <td><span class="tag ${statusTagClass(c.status)}">${escapeHtml(c.status)}</span></td>
          <td>
            <button class="btn btn-outline btn-sm view-complaint-btn" data-id="${escapeHtml(c.id)}" type="button">View</button>
          </td>
        </tr>
      `).join('');
    }

    // High Priority Recurring Issues
    const recList = document.getElementById('dashboardRecurringList');
    if (patterns.length === 0) {
      recList.innerHTML = `
        <div class="recurring-item">
          <div class="recurring-item-title">No multi-complaint repeat clusters in ${escapeHtml(scopeLabel)}</div>
          <div class="recurring-item-meta">Add 2+ complaints in the same category and district to trigger live repeat detection.</div>
        </div>
      `;
    } else {
      recList.innerHTML = patterns.slice(0, 4).map((p) => `
        <div class="recurring-item">
          <div class="recurring-item-top">
            <span class="recurring-item-title">${escapeHtml(p.district)}, ${escapeHtml(p.state)} — ${escapeHtml(p.category)}</span>
            <span class="tag tag-red">${p.items.length} repeats</span>
          </div>
          <div class="recurring-item-meta">
            <span>Dept: ${escapeHtml(p.department)}</span>
            <span>IDs: ${p.items.map((i) => escapeHtml(i.id)).join(', ')}</span>
          </div>
        </div>
      `).join('');
    }

    renderDashboardCharts(scoped);
  }

  function buildScopedMonthlySeries(scoped) {
    const { state: st, district: dist } = state.dashboardScope;
    // Scale baseline synthetically for selected state/district so charts visibly reflect the chosen jurisdiction
    let scale = 1;
    if (dist) {
      const dMatch = DISTRICT_BASELINES.find((d) => d.district === dist && (!st || d.state === st));
      scale = dMatch ? dMatch.baseTotal / 3360 : Math.max(0.02, scoped.length / 40);
    } else if (st) {
      const sMatch = STATE_BASELINES.find((s) => s.state === st);
      scale = sMatch ? sMatch.baseTotal / 3360 : Math.max(0.02, scoped.length / 40);
    }

    const total = MONTHLY_TREND_BASE.total.map((v, idx) => {
      const base = Math.round(v * scale);
      return idx === 5 ? base + scoped.length : base;
    });
    const resolved = MONTHLY_TREND_BASE.resolved.map((v, idx) => {
      const base = Math.round(v * scale);
      const scopedResolved = scoped.filter((c) => c.status === 'Resolved').length;
      return idx === 5 ? Math.min(total[5], base + scopedResolved) : base;
    });
    return { labels: MONTHLY_TREND_BASE.labels, total, resolved };
  }

  function renderDashboardCharts(scoped) {
    if (typeof window.Chart === 'undefined') return;

    // 1. Monthly Trend Line Chart
    const trendCtx = document.getElementById('monthlyTrendChart');
    if (trendCtx) {
      destroyChart('monthlyTrend');
      const series = buildScopedMonthlySeries(scoped);

      state.charts.monthlyTrend = new window.Chart(trendCtx, {
        type: 'line',
        data: {
          labels: series.labels,
          datasets: [
            {
              label: 'Total Grievances (Demo)',
              data: series.total,
              borderColor: '#2563eb',
              backgroundColor: 'rgba(37, 99, 235, 0.12)',
              fill: true,
              tension: 0.35,
              borderWidth: 2.5,
              pointRadius: 4
            },
            {
              label: 'Resolved (Demo)',
              data: series.resolved,
              borderColor: '#059669',
              backgroundColor: 'rgba(5, 150, 105, 0.06)',
              fill: false,
              tension: 0.35,
              borderWidth: 2.5,
              pointRadius: 4
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom' } },
          scales: {
            y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
            x: { grid: { display: false } }
          }
        }
      });
    }

    // 2. Category Distribution Doughnut
    const catCtx = document.getElementById('categoryDoughnutChart');
    if (catCtx) {
      destroyChart('categoryDoughnut');
      const counts = {};
      scoped.forEach((c) => {
        counts[c.category] = (counts[c.category] || 0) + 1;
      });
      const labels = Object.keys(counts);
      const values = Object.values(counts);
      const palette = ['#2563eb', '#0ea5e9', '#059669', '#f59e0b', '#ef4444', '#8b5cf6', '#14b8a6', '#ec4899'];

      state.charts.categoryDoughnut = new window.Chart(catCtx, {
        type: 'doughnut',
        data: {
          labels: labels.length ? labels : ['No records in scope'],
          datasets: [{
            data: values.length ? values : [1],
            backgroundColor: labels.length ? labels.map((_, idx) => palette[idx % palette.length]) : ['#e2e8f0'],
            borderWidth: 2,
            borderColor: '#ffffff'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '62%',
          plugins: {
            legend: {
              position: 'bottom',
              labels: { boxWidth: 12, font: { size: 11 } }
            }
          }
        }
      });
    }

    // 3. Department-wise Bar Chart
    const deptCtx = document.getElementById('departmentBarChart');
    if (deptCtx) {
      destroyChart('departmentBar');
      const deptCounts = {};
      scoped.forEach((c) => {
        const shortName = c.department
          .replace('Water Supply & Jal Board', 'Water / Jal')
          .replace('State Electricity & Power DISCOM', 'Electricity')
          .replace('Public Works & Highways (PWD)', 'Roads / PWD')
          .replace('Municipal Sanitation & Waste Mgmt', 'Sanitation')
          .replace('Public Health & Hospitals Dept', 'Healthcare')
          .replace('School & Higher Education Dept', 'Education')
          .replace('Food & Civil Supplies Dept', 'Food & PDS')
          .replace('Revenue & Urban Administration', 'Revenue');
        deptCounts[shortName] = (deptCounts[shortName] || 0) + 1;
      });

      const labels = Object.keys(deptCounts);
      const values = Object.values(deptCounts);

      state.charts.departmentBar = new window.Chart(deptCtx, {
        type: 'bar',
        data: {
          labels: labels.length ? labels : ['No records'],
          datasets: [{
            label: 'Scoped Demo Complaints',
            data: values.length ? values : [0],
            backgroundColor: '#1d4ed8',
            borderRadius: 6,
            maxBarThickness: 38
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, ticks: { stepSize: 1 }, grid: { color: '#f1f5f9' } },
            x: { grid: { display: false } }
          }
        }
      });
    }
  }

  /* ==================== 2. COMPLAINT MANAGEMENT ==================== */
  function renderComplaintsTable() {
    const search = (document.getElementById('complaintSearchInput')?.value || '').trim().toLowerCase();
    const stateFilter = document.getElementById('filterState')?.value || '';
    const distFilter = document.getElementById('filterDistrict')?.value || '';
    const catFilter = document.getElementById('filterCategory')?.value || '';
    const statusFilter = document.getElementById('filterStatus')?.value || '';

    const { repeatIdSet } = computeRepeatPatterns(state.complaints);

    const filtered = state.complaints.filter((c) => {
      if (stateFilter && c.state !== stateFilter) return false;
      if (distFilter && c.district !== distFilter) return false;
      if (catFilter && c.category !== catFilter) return false;
      if (statusFilter && c.status !== statusFilter) return false;
      if (search) {
        const haystack = `${c.id} ${c.description} ${c.locality} ${c.category} ${c.department} ${c.state} ${c.district} ${c.citizenName}`.toLowerCase();
        if (!haystack.includes(search)) return false;
      }
      return true;
    }).sort((a, b) => b.date.localeCompare(a.date));

    document.getElementById('complaintResultCount').textContent =
      `Showing ${filtered.length} of ${state.complaints.length} demo complaints`;

    const tbody = document.getElementById('complaintsTableBody');
    if (filtered.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" style="text-align:center; padding:2rem; color:#64748b;">
            No complaints match your current search or filters.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = filtered.map((c) => `
      <tr>
        <td>
          <span class="complaint-id-pill">${escapeHtml(c.id)}</span>
          ${repeatIdSet.has(c.id) ? '<div class="mt-1"><span class="tag tag-red">Repeat Cluster</span></div>' : ''}
        </td>
        <td class="desc-cell">
          <div class="desc-main">${escapeHtml(c.description)}</div>
          <div class="desc-sub">${escapeHtml(c.locality)} &bull; ${escapeHtml(c.citizenName)}</div>
        </td>
        <td>${escapeHtml(c.category)}</td>
        <td>${escapeHtml(c.department)}</td>
        <td>
          <strong>${escapeHtml(c.state)}</strong>
          <div class="desc-sub">${escapeHtml(c.district)}</div>
        </td>
        <td style="white-space:nowrap;">${escapeHtml(c.date)}</td>
        <td><span class="tag ${statusTagClass(c.status)}">${escapeHtml(c.status)}</span></td>
        <td>
          <button class="btn btn-outline btn-sm view-complaint-btn" data-id="${escapeHtml(c.id)}" type="button">
            View Details
          </button>
        </td>
      </tr>
    `).join('');
  }

  /* ==================== 3. AI COMPLAINT ANALYZER ==================== */
  function handleAnalyzeSubmit(event) {
    event.preventDefault();
    const textarea = document.getElementById('analyzerInput');
    const errorEl = document.getElementById('analyzerError');
    const stateHint = document.getElementById('analyzerState').value;
    const districtHint = document.getElementById('analyzerDistrict').value;
    const text = textarea.value.trim();

    if (text.length < 8) {
      errorEl.textContent = 'Please enter at least 8 characters of complaint text in Hindi or English.';
      textarea.focus();
      return;
    }
    errorEl.textContent = '';

    const result = analyzeComplaintText(text, stateHint, districtHint);
    state.lastAnalysis = { text, stateHint, districtHint, result };

    document.getElementById('analyzerEmptyState').hidden = true;
    document.getElementById('analyzerResults').hidden = false;

    document.getElementById('resCategory').textContent = result.category;
    document.getElementById('resDepartment').textContent = result.department;
    document.getElementById('resConfidenceText').textContent = `${result.confidence}%`;
    document.getElementById('resConfidenceBar').style.width = `${result.confidence}%`;
    document.getElementById('resLanguage').textContent = result.language;
    document.getElementById('resPriority').innerHTML =
      `<span class="tag ${priorityTagClass(result.priority)}">${escapeHtml(result.priority)} Priority</span>`;

    const kwContainer = document.getElementById('resKeywords');
    kwContainer.innerHTML = result.keywords.length > 0
      ? result.keywords.map((kw) => `<span class="keyword-pill">${escapeHtml(kw)}</span>`).join('')
      : '<span class="tag tag-neutral">No domain keyword matched</span>';

    document.getElementById('resExplanation').textContent = result.explanation;

    const repeatBox = document.getElementById('resRepeatMatches');
    if (result.repeatMatches.length > 0) {
      const sampleIds = result.repeatMatches.slice(0, 5).map((m) =>
        `<button class="id-link-btn view-complaint-btn" data-id="${escapeHtml(m.id)}" type="button">${escapeHtml(m.id)} (${escapeHtml(m.state)})</button>`
      ).join(' ');
      repeatBox.innerHTML = `
        <div><strong>${result.repeatMatches.length} similar complaint(s)</strong> found in demo records for <em>${escapeHtml(result.category)}</em>${stateHint ? ` in <em>${escapeHtml(stateHint)}</em>` : ''}${districtHint ? ` / <em>${escapeHtml(districtHint)}</em>` : ''}:</div>
        <div class="pattern-ids mt-2">${sampleIds}</div>
      `;
    } else {
      repeatBox.textContent = 'No existing repeat cluster matched in the selected State/District scope.';
    }
  }

  /* ==================== 4. REPEAT COMPLAINT DETECTION ==================== */
  function renderRepeatDetection() {
    const { patterns, repeatIdSet } = computeRepeatPatterns(state.complaints);
    const stateFilter = document.getElementById('repeatFilterState')?.value || '';
    const distFilter = document.getElementById('repeatFilterDistrict')?.value || '';
    const catFilter = document.getElementById('repeatFilterCategory')?.value || '';

    document.getElementById('repeatGroupsCount').textContent = String(patterns.length);
    document.getElementById('repeatLinkedCount').textContent = String(repeatIdSet.size);

    if (patterns.length > 0) {
      document.getElementById('repeatTopDistrict').textContent = `${patterns[0].district}`;
      document.getElementById('repeatTopDistrictMeta').textContent =
        `${patterns[0].state} • ${patterns[0].items.length} in "${patterns[0].category}"`;
      document.getElementById('repeatAvgCluster').textContent = (repeatIdSet.size / patterns.length).toFixed(1);
    } else {
      document.getElementById('repeatTopDistrict').textContent = '—';
      document.getElementById('repeatAvgCluster').textContent = '0';
    }

    const filtered = patterns.filter((p) => {
      if (stateFilter && p.state !== stateFilter) return false;
      if (distFilter && p.district !== distFilter) return false;
      if (catFilter && p.category !== catFilter) return false;
      return true;
    });

    const grid = document.getElementById('repeatPatternsGrid');
    if (filtered.length === 0) {
      grid.innerHTML = '<p style="color:#64748b;">No repeat clusters match the selected state, district, or category filter.</p>';
      return;
    }

    grid.innerHTML = filtered.map((p) => {
      const pendingCount = p.items.filter((i) => i.status !== 'Resolved').length;
      const severityTag = p.items.length >= 3 ? 'tag-red' : 'tag-amber';
      return `
        <article class="pattern-card">
          <div class="pattern-top">
            <div>
              <h3 class="pattern-title">${escapeHtml(p.district)}, ${escapeHtml(p.state)} &bull; ${escapeHtml(p.category)}</h3>
              <p class="card-desc">${escapeHtml(p.department)}</p>
            </div>
            <span class="tag ${severityTag}">${p.items.length} Complaints</span>
          </div>
          <div style="font-size:0.83rem; color:#475569;">
            <strong>Active / Unresolved:</strong> ${pendingCount} of ${p.items.length} &bull;
            <strong>Localities:</strong> ${p.items.map((i) => escapeHtml(i.locality)).slice(0, 2).join('; ')}
          </div>
          <div>
            <span class="result-label">Supporting Complaint IDs (Click to Inspect)</span>
            <div class="pattern-ids mt-1">
              ${p.items.map((i) => `
                <button class="id-link-btn view-complaint-btn" data-id="${escapeHtml(i.id)}" type="button">
                  ${escapeHtml(i.id)}
                </button>
              `).join('')}
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  /* ==================== 5. ROOT CAUSE INTELLIGENCE ==================== */
  function renderRootCause() {
    const grid = document.getElementById('rootCauseGrid');
    grid.innerHTML = ROOT_CAUSE_CLUSTERS.map((cluster) => {
      const matchingLive = state.complaints.filter(
        (c) => c.state === cluster.state && c.district === cluster.district && c.category === cluster.category
      );
      const sevClass = cluster.severity === 'High' ? 'tag-red' : 'tag-amber';

      return `
        <article class="rc-card">
          <div class="pattern-top">
            <div>
              <span class="complaint-id-pill">${escapeHtml(cluster.id)}</span>
              <span class="tag tag-blue" style="margin-left:0.35rem;">${escapeHtml(cluster.state)}</span>
              <h3 class="pattern-title mt-2">${escapeHtml(cluster.title)}</h3>
              <p class="card-desc">${escapeHtml(cluster.district)} &bull; ${escapeHtml(cluster.department)}</p>
            </div>
            <span class="tag ${sevClass}">${escapeHtml(cluster.severity)} Priority</span>
          </div>

          <div class="rc-hypothesis-box">
            <div class="rc-hypothesis-label">
              <i data-lucide="flask-conical"></i>
              <span>Hypothesis — Requires Officer Validation</span>
            </div>
            <p style="font-size:0.86rem; color:#78350f;">${escapeHtml(cluster.hypothesis)}</p>
          </div>

          <div>
            <span class="result-label">Supporting Evidence (${matchingLive.length} live demo records)</span>
            <ul class="rc-evidence-list mt-1">
              ${cluster.evidence.map((ev) => `<li>${escapeHtml(ev)}</li>`).join('')}
            </ul>
          </div>

          <div>
            <span class="result-label">Linked Complaint IDs</span>
            <div class="pattern-ids mt-1">
              ${matchingLive.map((m) => `
                <button class="id-link-btn view-complaint-btn" data-id="${escapeHtml(m.id)}" type="button">${escapeHtml(m.id)}</button>
              `).join('')}
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  /* ==================== 6. PREVENTIVE RECOMMENDATIONS ==================== */
  function renderRecommendations() {
    const stateFilter = document.getElementById('recStateFilter')?.value || '';
    const statusFilter = document.getElementById('recStatusFilter')?.value || '';

    const counts = { 'Pending Review': 0, Accepted: 0, Completed: 0, Rejected: 0 };
    state.recommendations.forEach((r) => {
      counts[r.status] = (counts[r.status] || 0) + 1;
    });

    document.getElementById('recSummaryBar').innerHTML = `
      <div class="rec-stat-pill"><span class="tag tag-amber">Pending Review</span> <strong>${counts['Pending Review']}</strong></div>
      <div class="rec-stat-pill"><span class="tag tag-blue">Accepted</span> <strong>${counts.Accepted}</strong></div>
      <div class="rec-stat-pill"><span class="tag tag-green">Completed</span> <strong>${counts.Completed}</strong></div>
      <div class="rec-stat-pill"><span class="tag tag-red">Rejected</span> <strong>${counts.Rejected}</strong></div>
    `;

    const filtered = state.recommendations.filter((r) => {
      if (stateFilter && r.state !== stateFilter) return false;
      if (statusFilter && r.status !== statusFilter) return false;
      return true;
    });

    const listEl = document.getElementById('recommendationsList');
    if (filtered.length === 0) {
      listEl.innerHTML = '<div class="card"><p style="color:#64748b;">No recommendations match this state or status filter.</p></div>';
      return;
    }

    listEl.innerHTML = filtered.map((rec) => `
      <article class="rec-card">
        <div class="pattern-top">
          <div>
            <span class="complaint-id-pill">${escapeHtml(rec.id)}</span>
            <span class="tag tag-neutral" style="margin-left:0.35rem;">${escapeHtml(rec.district)}, ${escapeHtml(rec.state)}</span>
            <h3 class="pattern-title mt-2">${escapeHtml(rec.title)}</h3>
            <p class="card-desc">${escapeHtml(rec.department)}</p>
          </div>
          <span class="tag ${statusTagClass(rec.status)}">${escapeHtml(rec.status)}</span>
        </div>

        <p style="font-size:0.86rem; color:#334155;">${escapeHtml(rec.description)}</p>

        <div style="font-size:0.8rem; color:#047857; font-weight:600;">
          Expected Impact (Demo): ${escapeHtml(rec.impact)}
          ${rec.updatedAt ? `<span style="color:#64748b; font-weight:400;"> &bull; Updated ${escapeHtml(rec.updatedAt)}</span>` : ''}
        </div>

        <div class="rec-actions">
          <button class="btn btn-primary btn-sm rec-action-btn" data-id="${escapeHtml(rec.id)}" data-status="Accepted" type="button" ${rec.status === 'Accepted' ? 'disabled' : ''}>
            <i data-lucide="thumbs-up"></i>
            <span>Accept</span>
          </button>
          <button class="btn btn-success btn-sm rec-action-btn" data-id="${escapeHtml(rec.id)}" data-status="Completed" type="button" ${rec.status === 'Completed' ? 'disabled' : ''}>
            <i data-lucide="check-check"></i>
            <span>Mark Completed</span>
          </button>
          <button class="btn btn-danger-outline btn-sm rec-action-btn" data-id="${escapeHtml(rec.id)}" data-status="Rejected" type="button" ${rec.status === 'Rejected' ? 'disabled' : ''}>
            <i data-lucide="x-circle"></i>
            <span>Reject</span>
          </button>
        </div>
      </article>
    `).join('');
  }

  function updateRecommendationStatus(recId, newStatus) {
    const rec = state.recommendations.find((r) => r.id === recId);
    if (!rec) return;
    rec.status = newStatus;
    rec.updatedAt = new Date().toISOString().slice(0, 10);
    saveRecommendations();
    renderRecommendations();
    refreshIcons();
    showToast(`Recommendation ${recId} marked as "${newStatus}".`, 'success');
  }

  /* ==================== 7. STATE & DISTRICT ANALYTICS ==================== */
  function computeStateStats() {
    const seedIds = new Set(SEED_COMPLAINTS.map((s) => s.id));
    const userAdded = state.complaints.filter((c) => !seedIds.has(c.id));

    const map = new Map();
    STATE_BASELINES.forEach((b) => {
      map.set(b.state, { ...b });
    });

    // Include any user-added complaints even for states outside the 12 baseline showcase states
    userAdded.forEach((c) => {
      if (!map.has(c.state)) {
        map.set(c.state, {
          state: c.state,
          baseTotal: 0,
          baseResolved: 0,
          repeatPct: 0,
          topCategory: c.category,
          avgDays: 4.5
        });
      }
    });

    return Array.from(map.values()).map((b) => {
      const extra = userAdded.filter((c) => c.state === b.state);
      const extraResolved = extra.filter((c) => c.status === 'Resolved').length;
      const total = b.baseTotal + extra.length;
      const resolved = b.baseResolved + extraResolved;
      const pending = total - resolved;
      const resolutionRate = total ? Math.round((resolved / total) * 100) : 0;
      return { ...b, total, resolved, pending, resolutionRate };
    });
  }

  function computeDistrictStats(focusState = '') {
    const seedIds = new Set(SEED_COMPLAINTS.map((s) => s.id));
    const userAdded = state.complaints.filter((c) => !seedIds.has(c.id));

    const map = new Map();
    DISTRICT_BASELINES.forEach((b) => {
      map.set(`${b.state}__${b.district}`, { ...b });
    });

    userAdded.forEach((c) => {
      const key = `${c.state}__${c.district}`;
      if (!map.has(key)) {
        map.set(key, {
          state: c.state,
          district: c.district,
          baseTotal: 0,
          baseResolved: 0,
          repeatPct: 0,
          topCategory: c.category,
          avgDays: 4.2
        });
      }
    });

    return Array.from(map.values())
      .filter((d) => !focusState || d.state === focusState)
      .map((b) => {
        const extra = userAdded.filter((c) => c.state === b.state && c.district === b.district);
        const extraResolved = extra.filter((c) => c.status === 'Resolved').length;
        const total = b.baseTotal + extra.length;
        const resolved = b.baseResolved + extraResolved;
        const pending = total - resolved;
        const resolutionRate = total ? Math.round((resolved / total) * 100) : 0;
        return { ...b, total, resolved, pending, resolutionRate };
      });
  }

  function renderStateDistrictAnalytics() {
    const focusState = document.getElementById('analyticsStateFilter')?.value || '';
    const search = (document.getElementById('districtSearchInput')?.value || '').trim().toLowerCase();

    const stateStats = computeStateStats();
    const districtStats = computeDistrictStats(focusState);

    const sortedVol = [...stateStats].sort((a, b) => b.total - a.total);
    const sortedRate = [...stateStats].sort((a, b) => b.resolutionRate - a.resolutionRate);
    const avgRepeat = stateStats.length
      ? Math.round(stateStats.reduce((acc, s) => acc + s.repeatPct, 0) / stateStats.length)
      : 0;

    document.getElementById('distCoveredCount').textContent = String(ALL_STATES.length);
    document.getElementById('distTopVolume').textContent = sortedVol[0]?.state || '—';
    document.getElementById('distTopVolumeMeta').textContent = `${sortedVol[0]?.total || 0} synthetic complaints`;
    document.getElementById('distBestRate').textContent =
      sortedRate[0] ? `${sortedRate[0].state} (${sortedRate[0].resolutionRate}%)` : '—';
    document.getElementById('distBestRateMeta').textContent =
      sortedRate[0] ? `${sortedRate[0].resolved} resolved of ${sortedRate[0].total}` : '';
    document.getElementById('distAvgRepeat').textContent = `${avgRepeat}%`;

    const filteredStates = stateStats.filter((s) => {
      if (focusState && s.state !== focusState) return false;
      if (search && !s.state.toLowerCase().includes(search) && !s.topCategory.toLowerCase().includes(search)) return false;
      return true;
    });

    document.getElementById('stateTableBody').innerHTML = filteredStates.length
      ? filteredStates.map((s) => `
        <tr>
          <td><strong>${escapeHtml(s.state)}</strong></td>
          <td>${s.total}</td>
          <td>${s.resolved}</td>
          <td>${s.pending}</td>
          <td><span class="tag ${s.repeatPct >= 23 ? 'tag-red' : 'tag-amber'}">${s.repeatPct}%</span></td>
          <td>${escapeHtml(s.topCategory)}</td>
          <td>${s.avgDays} days</td>
          <td><span class="tag ${s.resolutionRate >= 80 ? 'tag-green' : 'tag-blue'}">${s.resolutionRate}%</span></td>
        </tr>
      `).join('')
      : `<tr><td colspan="8" style="text-align:center; padding:1.5rem; color:#64748b;">No synthetic baseline data for "${escapeHtml(focusState)}". Log a demo complaint in this state to track it live.</td></tr>`;

    const filteredDistricts = districtStats.filter((d) =>
      !search ||
      d.district.toLowerCase().includes(search) ||
      d.state.toLowerCase().includes(search) ||
      d.topCategory.toLowerCase().includes(search)
    );

    document.getElementById('districtTableBody').innerHTML = filteredDistricts.length
      ? filteredDistricts.map((d) => `
        <tr>
          <td><strong>${escapeHtml(d.district)}</strong></td>
          <td>${escapeHtml(d.state)}</td>
          <td>${d.total}</td>
          <td>${d.resolved}</td>
          <td>${d.pending}</td>
          <td><span class="tag ${d.repeatPct >= 23 ? 'tag-red' : 'tag-amber'}">${d.repeatPct}%</span></td>
          <td>${escapeHtml(d.topCategory)}</td>
          <td>${d.avgDays} days</td>
          <td><span class="tag ${d.resolutionRate >= 80 ? 'tag-green' : 'tag-blue'}">${d.resolutionRate}%</span></td>
        </tr>
      `).join('')
      : `<tr><td colspan="9" style="text-align:center; padding:1.5rem; color:#64748b;">No districts match the selected filter.</td></tr>`;

    document.getElementById('districtChartDesc').textContent = focusState
      ? `District comparison for ${focusState} (synthetic demonstration data)`
      : 'Top monitored districts across Indian States (synthetic demonstration data)';

    renderAnalyticsCharts(stateStats, districtStats);
  }

  function renderAnalyticsCharts(stateStats, districtStats) {
    if (typeof window.Chart === 'undefined') return;

    const sVolCtx = document.getElementById('stateVolumeChart');
    if (sVolCtx) {
      destroyChart('stateVolume');
      state.charts.stateVolume = new window.Chart(sVolCtx, {
        type: 'bar',
        data: {
          labels: stateStats.map((s) => s.state.replace(' (NCT)', '')),
          datasets: [
            {
              label: 'Total Complaints (Demo)',
              data: stateStats.map((s) => s.total),
              backgroundColor: '#1d4ed8',
              borderRadius: 5
            },
            {
              label: 'Resolved (Demo)',
              data: stateStats.map((s) => s.resolved),
              backgroundColor: '#10b981',
              borderRadius: 5
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom' } },
          scales: {
            y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
            x: { grid: { display: false } }
          }
        }
      });
    }

    const sRateCtx = document.getElementById('stateResolutionChart');
    if (sRateCtx) {
      destroyChart('stateResolution');
      const ordered = [...stateStats].sort((a, b) => b.resolutionRate - a.resolutionRate);
      state.charts.stateResolution = new window.Chart(sRateCtx, {
        type: 'bar',
        data: {
          labels: ordered.map((s) => s.state.replace(' (NCT)', '')),
          datasets: [{
            label: 'Resolution Rate (%)',
            data: ordered.map((s) => s.resolutionRate),
            backgroundColor: ordered.map((s) => s.resolutionRate >= 82 ? '#059669' : s.resolutionRate >= 76 ? '#2563eb' : '#d97706'),
            borderRadius: 5
          }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { min: 50, max: 100, grid: { color: '#f1f5f9' } },
            y: { grid: { display: false } }
          }
        }
      });
    }

    const dVolCtx = document.getElementById('districtVolumeChart');
    if (dVolCtx) {
      destroyChart('districtVolume');
      const topDistricts = [...districtStats].sort((a, b) => b.total - a.total).slice(0, 12);
      state.charts.districtVolume = new window.Chart(dVolCtx, {
        type: 'bar',
        data: {
          labels: topDistricts.length ? topDistricts.map((d) => `${d.district}`) : ['No records'],
          datasets: [
            {
              label: 'Total (Demo)',
              data: topDistricts.length ? topDistricts.map((d) => d.total) : [0],
              backgroundColor: '#2563eb',
              borderRadius: 5
            },
            {
              label: 'Resolved (Demo)',
              data: topDistricts.length ? topDistricts.map((d) => d.resolved) : [0],
              backgroundColor: '#10b981',
              borderRadius: 5
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom' } },
          scales: {
            y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
            x: { grid: { display: false } }
          }
        }
      });
    }
  }

  /* ==================== MODALS: ADD & VIEW COMPLAINT ==================== */
  function openModal(modalId) {
    const el = document.getElementById(modalId);
    if (el) el.hidden = false;
  }

  function closeModal(modalId) {
    const el = document.getElementById(modalId);
    if (el) el.hidden = true;
  }

  function openAddComplaintModal(prefill = null) {
    const form = document.getElementById('addComplaintForm');
    form.reset();
    document.querySelectorAll('#addComplaintForm .field-error').forEach((el) => {
      el.textContent = '';
    });
    document.getElementById('newDate').value = new Date().toISOString().slice(0, 10);

    // Pre-fill from dashboard scope or AI analyzer if available
    const defaultState = prefill?.state || state.dashboardScope.state || '';
    if (defaultState && ALL_STATES.includes(defaultState)) {
      document.getElementById('newState').value = defaultState;
    }
    syncNewDistrictDatalist();

    const defaultDistrict = prefill?.district || state.dashboardScope.district || '';
    if (defaultDistrict) document.getElementById('newDistrict').value = defaultDistrict;

    if (prefill) {
      if (prefill.description) document.getElementById('newDescription').value = prefill.description;
      if (prefill.category && CATEGORIES.includes(prefill.category)) {
        document.getElementById('newCategory').value = prefill.category;
      }
      if (prefill.department && DEPARTMENTS.includes(prefill.department)) {
        document.getElementById('newDepartment').value = prefill.department;
      }
      if (prefill.priority) document.getElementById('newPriority').value = prefill.priority;
    }

    openModal('addComplaintModal');
  }

  function handleAddComplaintSubmit(event) {
    event.preventDefault();
    const citizenName = document.getElementById('newCitizenName').value.trim();
    const stateVal = document.getElementById('newState').value;
    const district = document.getElementById('newDistrict').value.trim();
    const category = document.getElementById('newCategory').value;
    const department = document.getElementById('newDepartment').value;
    const locality = document.getElementById('newLocality').value.trim();
    const date = document.getElementById('newDate').value;
    const priority = document.getElementById('newPriority').value;
    const status = document.getElementById('newStatus').value;
    const description = document.getElementById('newDescription').value.trim();

    let valid = true;
    const setErr = (id, msg) => {
      document.getElementById(id).textContent = msg;
      if (msg) valid = false;
    };

    setErr('errCitizenName', citizenName.length < 2 ? 'Enter a demo citizen name (min 2 chars).' : '');
    setErr('errState', !stateVal ? 'Select a State or Union Territory.' : '');
    setErr('errDistrict', district.length < 2 ? 'Enter or select a district.' : '');
    setErr('errCategory', !category ? 'Select a grievance category.' : '');
    setErr('errDepartment', !department ? 'Select a responsible department.' : '');
    setErr('errLocality', locality.length < 3 ? 'Enter ward or locality.' : '');
    setErr('errDate', !date ? 'Select complaint date.' : '');
    setErr('errDescription', description.length < 10 ? 'Description must be at least 10 characters.' : '');

    if (!valid) return;

    const maxNum = state.complaints.reduce((max, c) => {
      const n = parseInt(String(c.id).split('-').pop(), 10);
      return Number.isFinite(n) && n > max ? n : max;
    }, 1024);

    const newRecord = {
      id: `IND-2026-${maxNum + 1}`,
      citizenName,
      description,
      locality,
      category,
      department,
      state: stateVal,
      district,
      date,
      priority,
      status
    };

    state.complaints.unshift(newRecord);
    saveComplaints();
    closeModal('addComplaintModal');
    renderActiveSection(state.activePage);
    showToast(`Demo complaint ${newRecord.id} (${district}, ${stateVal}) saved locally.`, 'success');
  }

  function openViewComplaintModal(complaintId) {
    const item = state.complaints.find((c) => c.id === complaintId);
    if (!item) return;
    state.selectedComplaintId = complaintId;

    const { repeatIdSet } = computeRepeatPatterns(state.complaints);
    document.getElementById('viewComplaintId').textContent = item.id;
    document.getElementById('viewRepeatBadge').hidden = !repeatIdSet.has(item.id);
    document.getElementById('detailStatusSelect').value = item.status;

    document.getElementById('viewComplaintBody').innerHTML = `
      <div class="detail-grid">
        <div class="detail-item"><label>Citizen (Demo)</label><strong>${escapeHtml(item.citizenName)}</strong></div>
        <div class="detail-item"><label>State &amp; District</label><strong>${escapeHtml(item.district)}, ${escapeHtml(item.state)}</strong></div>
        <div class="detail-item"><label>Ward / Locality</label><strong>${escapeHtml(item.locality)}</strong></div>
        <div class="detail-item"><label>Logged Date</label><strong>${escapeHtml(item.date)}</strong></div>
        <div class="detail-item"><label>Category</label><strong>${escapeHtml(item.category)}</strong></div>
        <div class="detail-item"><label>Department</label><strong>${escapeHtml(item.department)}</strong></div>
      </div>
      <div style="margin-bottom:0.85rem;">
        <span class="tag ${priorityTagClass(item.priority)}">${escapeHtml(item.priority)} Priority</span>
        <span class="tag ${statusTagClass(item.status)}" style="margin-left:0.35rem;">${escapeHtml(item.status)}</span>
      </div>
      <div>
        <span class="result-label">Complaint Description</span>
        <div class="detail-desc-box mt-1">${escapeHtml(item.description)}</div>
      </div>
    `;

    openModal('viewComplaintModal');
  }

  /* ==================== EVENT WIRING ==================== */
  function bindEvents() {
    document.querySelectorAll('.nav-item[data-page]').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo(btn.dataset.page));
    });

    document.querySelectorAll('[data-nav-target]').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo(btn.dataset.navTarget));
    });

    document.getElementById('openSidebarBtn')?.addEventListener('click', openMobileSidebar);
    document.getElementById('closeSidebarBtn')?.addEventListener('click', closeMobileSidebar);
    document.getElementById('sidebarOverlay')?.addEventListener('click', closeMobileSidebar);

    // Dashboard State & District Scope Filters
    document.getElementById('dashboardStateFilter')?.addEventListener('change', (e) => {
      state.dashboardScope.state = e.target.value;
      state.dashboardScope.district = '';
      syncDistrictDropdown('dashboardStateFilter', 'dashboardDistrictFilter', 'All Districts');
      renderDashboard();
      refreshIcons();
    });

    document.getElementById('dashboardDistrictFilter')?.addEventListener('change', (e) => {
      state.dashboardScope.district = e.target.value;
      renderDashboard();
      refreshIcons();
    });

    document.getElementById('resetDashboardScopeBtn')?.addEventListener('click', () => {
      state.dashboardScope.state = '';
      state.dashboardScope.district = '';
      document.getElementById('dashboardStateFilter').value = '';
      syncDistrictDropdown('dashboardStateFilter', 'dashboardDistrictFilter', 'All Districts');
      renderDashboard();
      refreshIcons();
    });

    // Add complaint modal triggers
    document.getElementById('topbarAddComplaintBtn')?.addEventListener('click', () => openAddComplaintModal());
    document.getElementById('openAddComplaintBtn')?.addEventListener('click', () => openAddComplaintModal());
    document.getElementById('addComplaintForm')?.addEventListener('submit', handleAddComplaintSubmit);

    document.getElementById('newState')?.addEventListener('change', () => {
      document.getElementById('newDistrict').value = '';
      syncNewDistrictDatalist();
    });

    document.getElementById('newCategory')?.addEventListener('change', (e) => {
      const mapped = CATEGORY_TO_DEPT[e.target.value];
      if (mapped) document.getElementById('newDepartment').value = mapped;
    });

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.hidden = true;
      });
    });

    document.getElementById('saveDetailStatusBtn')?.addEventListener('click', () => {
      const target = state.complaints.find((c) => c.id === state.selectedComplaintId);
      if (!target) return;
      target.status = document.getElementById('detailStatusSelect').value;
      saveComplaints();
      openViewComplaintModal(target.id);
      renderActiveSection(state.activePage);
      showToast(`Status updated for ${target.id} (${target.status}).`, 'success');
    });

    document.addEventListener('click', (e) => {
      const viewBtn = e.target.closest('.view-complaint-btn');
      if (viewBtn) {
        openViewComplaintModal(viewBtn.dataset.id);
        return;
      }

      const recBtn = e.target.closest('.rec-action-btn');
      if (recBtn) {
        updateRecommendationStatus(recBtn.dataset.id, recBtn.dataset.status);
      }
    });

    // Complaint Management filters
    document.getElementById('filterState')?.addEventListener('change', () => {
      document.getElementById('filterDistrict').value = '';
      syncDistrictDropdown('filterState', 'filterDistrict', 'All Districts');
      renderComplaintsTable();
    });

    ['complaintSearchInput', 'filterDistrict', 'filterCategory', 'filterStatus'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener(id === 'complaintSearchInput' ? 'input' : 'change', renderComplaintsTable);
    });

    document.getElementById('clearFiltersBtn')?.addEventListener('click', () => {
      document.getElementById('complaintSearchInput').value = '';
      document.getElementById('filterState').value = '';
      syncDistrictDropdown('filterState', 'filterDistrict', 'All Districts');
      document.getElementById('filterCategory').value = '';
      document.getElementById('filterStatus').value = '';
      renderComplaintsTable();
    });

    document.getElementById('resetDemoDataBtn')?.addEventListener('click', () => {
      state.complaints = cloneData(SEED_COMPLAINTS);
      saveComplaints();
      renderActiveSection(state.activePage);
      showToast('Pan-India demo complaints restored to initial dataset.', 'info');
    });

    // AI Analyzer
    document.getElementById('analyzerState')?.addEventListener('change', () => {
      document.getElementById('analyzerDistrict').value = '';
      syncDistrictDropdown('analyzerState', 'analyzerDistrict', 'Any District');
    });

    document.querySelectorAll('.chip-btn[data-sample]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const sample = ANALYZER_SAMPLES[chip.dataset.sample];
        if (!sample) return;
        document.getElementById('analyzerInput').value = sample.text;
        document.getElementById('analyzerState').value = sample.state;
        syncDistrictDropdown('analyzerState', 'analyzerDistrict', 'Any District');
        document.getElementById('analyzerDistrict').value = sample.district;
        document.getElementById('analyzerError').textContent = '';
      });
    });

    document.getElementById('analyzerForm')?.addEventListener('submit', handleAnalyzeSubmit);

    document.getElementById('clearAnalyzerBtn')?.addEventListener('click', () => {
      document.getElementById('analyzerInput').value = '';
      document.getElementById('analyzerState').value = '';
      syncDistrictDropdown('analyzerState', 'analyzerDistrict', 'Any District');
      document.getElementById('analyzerError').textContent = '';
      document.getElementById('analyzerEmptyState').hidden = false;
      document.getElementById('analyzerResults').hidden = true;
      state.lastAnalysis = null;
    });

    document.getElementById('logAnalyzedComplaintBtn')?.addEventListener('click', () => {
      if (!state.lastAnalysis) return;
      const { text, stateHint, districtHint, result } = state.lastAnalysis;
      openAddComplaintModal({
        description: text,
        state: stateHint,
        district: districtHint,
        category: result.category,
        department: result.department,
        priority: result.priority
      });
    });

    // Repeat Detection filters
    document.getElementById('repeatFilterState')?.addEventListener('change', () => {
      document.getElementById('repeatFilterDistrict').value = '';
      syncDistrictDropdown('repeatFilterState', 'repeatFilterDistrict', 'All Districts');
      renderRepeatDetection();
    });

    ['repeatFilterDistrict', 'repeatFilterCategory'].forEach((id) => {
      document.getElementById(id)?.addEventListener('change', renderRepeatDetection);
    });

    // Recommendations filters & reset
    ['recStateFilter', 'recStatusFilter'].forEach((id) => {
      document.getElementById(id)?.addEventListener('change', renderRecommendations);
    });

    document.getElementById('resetRecsBtn')?.addEventListener('click', () => {
      state.recommendations = cloneData(SEED_RECOMMENDATIONS);
      saveRecommendations();
      renderRecommendations();
      refreshIcons();
      showToast('Preventive action statuses reset to demo defaults.', 'info');
    });

    // State & District Analytics filters
    document.getElementById('analyticsStateFilter')?.addEventListener('change', renderStateDistrictAnalytics);
    document.getElementById('districtSearchInput')?.addEventListener('input', renderStateDistrictAnalytics);
  }

  /* ==================== INITIALIZATION ==================== */
  function init() {
    loadState();
    populateAllDropdowns();
    bindEvents();
    navigateTo('dashboard');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
