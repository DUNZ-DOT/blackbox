import { Event } from '@/types/event';

export const predefinedActivities: Omit<Event, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    description: "Field demarcation of constituencies and electoral areas and reorganisation of polling stations",
    startDate: "2024-08-06",
    endDate: "2024-08-16",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Display of constituencies, electoral areas, and their polling stations at Sub Counties and Parishes",
    startDate: "2024-09-20",
    endDate: "2024-10-11",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Receipt and handling of complaints arising from the demarcation of electoral areas and reorganisation of polling stations",
    startDate: "2024-09-27",
    endDate: "2024-10-26",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "General Update of the Register in each parish/ward, in line with Article 61 (1)(e) of the Constitution",
    startDate: "2025-01-03",
    endDate: "2025-01-25",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Compilation of Youth, PWDs, Older Persons, Workers, UPDF, and Professional Bodies Voters Registers, in line with The Electoral Commission Act, Sec. 18(1)",
    startDate: "2025-01-03",
    endDate: "2025-01-25",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Cut-off of Update of the National Voters' Register and Compilation of Youth, PWDs, Older Persons & Workers Registers, in line with EC Act Sec. 19(7) & 19(8)(a)",
    startDate: "2025-01-25",
    endDate: "2025-01-25",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Display of the National Voters' Register at each Polling Station in line with EC Act, Sec 24(1) & Sec 25(1)",
    startDate: "2025-04-18",
    endDate: "2025-05-08",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Display of Special Interest Groups (SIGs) Committees Voters Register in each Village/KCCA/UPDF/EC/Workers Offices",
    startDate: "2025-04-18",
    endDate: "2025-04-28",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Display of Tribunal recommendations at each Parish/Ward, in line with the EC Act Sec 25(1a)",
    startDate: "2025-05-09",
    endDate: "2025-05-19",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Deadline for resignation by public servants wishing to contest in Special Interest Groups (SIGs) Committee Elections",
    startDate: "2025-04-28",
    endDate: "2025-04-28",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Nomination of Village SIGs Committees Candidates: Older Persons, Persons with Disabilities and Youth",
    startDate: "2025-06-02",
    endDate: "2025-06-10",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Nomination of Parish/Ward SIGs Committee Candidates, Older Persons (OP), Persons with Disabilities (PWDs) and Youth",
    startDate: "2025-06-26",
    endDate: "2025-06-27",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Deadline for establishing academic papers with the EC by aspiring candidates for Local Governments Elections",
    startDate: "2025-07-03",
    endDate: "2025-07-03",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Deadline for establishing academic papers with the EC by aspiring candidates for Parliamentary Elections",
    startDate: "2025-07-16",
    endDate: "2025-07-16",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Deadline for establishing academic papers with the EC by aspiring candidates for Presidential Elections",
    startDate: "2025-08-01",
    endDate: "2025-08-01",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Deadline for resignation by public servants intending to contest Parliamentary Elections",
    startDate: "2025-06-13",
    endDate: "2025-06-13",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Deadline for resignation by public servants intending to contest Local Governments Elections",
    startDate: "2025-08-02",
    endDate: "2025-08-02",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Deadline for resignation by public servants intending to contest Presidential Elections",
    startDate: "2025-10-01",
    endDate: "2025-10-01",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Nomination of Sub- County, Town & Municipal Division SIGs Committees Candidates, Older Persons, PwDs, Youth",
    startDate: "2025-07-14",
    endDate: "2025-07-15",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Holding Sub- County Conferences to elect Non-unionised Workers Delegates to the District/City",
    startDate: "2025-07-11",
    endDate: "2025-07-11",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Nomination of Municipality/City Division SIG Committees Candidates, Older Persons, Persons with Disabilities, Youth",
    startDate: "2025-07-24",
    endDate: "2025-07-25",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Nomination of District and City SIGs Committee Candidates, Older Persons, Persons with Disabilities, Youth",
    startDate: "2025-08-11",
    endDate: "2025-08-12",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Holding of District Conferences to elect Non-unionised Workers Delegates to the Regions",
    startDate: "2025-08-07",
    endDate: "2025-08-07",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Nomination, Campaigns, and Polling for the National Youth Council Committee",
    startDate: "2025-08-27",
    endDate: "2025-08-29",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Nomination of Candidates for Local Governments, including SIGs, in line with Section 132(1) of the Local Governments Act, Cap 138",
    startDate: "2025-09-03",
    endDate: "2025-09-12",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Nomination of Candidates for Parliamentary Elections in line with Section 26 of the Parliamentary Elections Act, Cap 177",
    startDate: "2025-09-16",
    endDate: "2025-09-17",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Nomination of Candidates for Presidential Elections",
    startDate: "2025-09-23",
    endDate: "2025-09-24",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Nomination of candidates for SIGs Representatives to Local Governments",
    startDate: "2025-12-08",
    endDate: "2025-12-12",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Conduct of candidates' campaigns (Presidential) in line with Section 22(1) of the Presidential Elections Act",
    startDate: "2025-10-04",
    endDate: "2026-01-12",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Conduct of candidates' campaigns (Parliamentary) in line with Section 38 of the Parliamentary Elections Act, Cap 177",
    startDate: "2025-09-23",
    endDate: "2026-01-12",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Conduct of candidates' campaigns (Local Governments, including SIGs)",
    startDate: "2025-09-13",
    endDate: "2026-01-12",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  },
  {
    description: "Polling Period for Presidential, Parliamentary, and Local Government Councils (City/District, Municipality/City Division, and Sub County, Town, Municipal Division), including SIGs Representatives, in line with Article 61(2) of the Constitution",
    startDate: "2026-01-12",
    endDate: "2026-02-09",
    startTime: "08:00",
    endTime: "17:00",
    priority: "Independent Electoral Commission",
    alertTimes: ["1month", "1week", "1day"]
  }
];
