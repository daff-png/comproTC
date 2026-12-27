import {
  MonitorSmartphone, Cable, Server, UserRoundCheck, ScanSearch, ShieldCheck,
  Waypoints, Palette, PanelsTopLeft, Workflow, Factory, Route,
  ClipboardList, ChartSpline, SearchCheck,
} from 'lucide-react';

// Each scope item describes work included in this practice.
export const whatsapp = 'https://wa.me/6289508437967';
export const instagram = 'https://www.instagram.com/temancanggih_id/';
export const practices = [
  {
    id:'expertise', title:'System Development', label:'Software', file:'orders.ts',
    scope:[
      [MonitorSmartphone, 'Web & mobile app development'],
      [Cable, 'API integration'],
      [Server, 'IT infrastructure planning'],
    ],
  },
  {
    id:'cyber', title:'Cyber Analysis', label:'Security', file:'Network map',
    scope:[
      [UserRoundCheck, 'User access reviews'],
      [ScanSearch, 'Security risk assessments'],
      [ShieldCheck, 'Security recommendations'],
    ],
  },
  {
    id:'branding', title:'Branding Development', label:'Branding', file:'TC identity',
    scope:[
      [Waypoints, 'Brand strategy & positioning'],
      [Palette, 'Logo design & typography'],
      [PanelsTopLeft, 'Digital interface design'],
    ],
  },
  {
    id:'factory', title:'Factory Consulting', label:'Operations', file:'Production flow',
    scope:[
      [Workflow, 'Production workflow mapping'],
      [Factory, 'Process efficiency reviews'],
      [Route, 'Digital order tracking plans'],
    ],
  },
  {
    id:'business', title:'Business Analysis', label:'Insights', file:'Sales overview',
    scope:[
      [ClipboardList, 'Business requirements analysis'],
      [ChartSpline, 'Operational data analysis'],
      [SearchCheck, 'Market opportunity research'],
    ],
  },
];
export const people = [
  ['Muhammad Syafiq','CEO & Founder'],
  ['Nathan Chandra','Co-Founder, COO & Project Manager'],
  ['Rizq S Valeant','Chief Technology Officer'],
];

