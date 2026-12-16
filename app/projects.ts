export const profile = {name:'Syed Muksid Ali B', email:'syedsma2525@gmail.com', github:'https://github.com/XlordCodes', linkedin:'https://www.linkedin.com/in/syedmuksid/'};
export type Shot = {file:string;alt:string;w:number;h:number};
export type Project = {slug:string;title:string;kind:string;status:string;summary:string;stack:string;detail:string;note?:string;repo?:string;metric?:string;shots:Shot[]};
export const projects: Project[] = [
 {slug:'northstar-crm', title:'Northstar CRM', kind:'Backend systems', status:'Application', summary:'A CRM backend for contacts, customer messages and campaign delivery.', stack:'Python / FastAPI / PostgreSQL / Celery / Redis', detail:'The repository separates API requests from background jobs. It uses PostgreSQL for CRM records, Redis and Celery for work queues, and a React dashboard for the operator.', shots:[
  {file:'northstar-receivables', alt:'Finance screen showing the receivables summary and the invoice table', w:1000, h:625},
  {file:'northstar-inbox', alt:'Inbox with the follow-up filters above the thread list, the unpaid invoice first, and a WhatsApp conversation open beside it', w:1000, h:625},
  {file:'northstar-history', alt:'Money history panel listing a changed invoice total over the invoice sheet', w:1000, h:625},
  {file:'northstar-thread', alt:'An empty WhatsApp thread with the reply box disabled', w:1000, h:625},
 ]},
 {slug:'bio-nlp', title:'Nanopore read error correction', kind:'Deep learning', status:'In progress', summary:'A sequence-to-sequence prototype for correcting errors in Nanopore reads.', stack:'Python / PyTorch', detail:'The prototype uses a CNN and bidirectional LSTM encoder, attention, and a separate run-length signal for repeated bases.', note:'The code and architecture still need work. No benchmarked metrics are available.', repo:'bio-nlp', shots:[
  {file:'bio-nlp-console', alt:'Genome repair console showing a read, its correction statistics and the correction ledger', w:1000, h:625},
 ]},
 {slug:'phishing-detection', title:'Phishing URL detection', kind:'Applied machine learning', status:'Demonstration', summary:'A local phishing URL classifier with a FastAPI endpoint and a React interface.', stack:'Python / FastAPI / PyTorch / Transformers / React', metric:'82.8% accuracy', detail:'A pretrained URLBert Tiny v4 model returns a phishing or benign prediction. In the local setup the browser submits to a FastAPI process on the same machine.', note:'Measured on 4,958 URLs the model had never seen, captured 15 December 2026: 2,479 verified phishing URLs from PhishTank and OpenPhish against 2,479 domains from the Tranco list, scored through the app. 82.8% accuracy and 0.821 F1, with 79% of the phishing URLs caught and 14% of the legitimate ones flagged. The classifier is a pretrained model run as-is; the API, the interface and the URL handling around it are the part written here.', repo:'phishing-detection-system', shots:[
  {file:'phishing-detector', alt:'URL phishing detection page returning a high-risk phishing verdict for a sample URL', w:1000, h:625},
 ]},
 {slug:'fake-news-detection', title:'Fake news detection', kind:'Model comparison', status:'Demonstration', summary:'Four classifiers score the same news article side by side.', stack:'Python / scikit-learn / pandas / Flask', metric:'38,591 unique articles', detail:'A Flask interface compares logistic regression, Naive Bayes, Linear SVM and random forest predictions. The four models use TF-IDF features from a merged news dataset.', repo:'fake-news-detection', shots:[
  {file:'fake-news-detector', alt:'Fake news detector scoring one article across four classifiers', w:1000, h:625},
 ]},
 {slug:'campus-transit', title:'Campus Transit', kind:'Frontend prototype', status:'Simulation', summary:'A simulated shuttle tracker with separate student, driver and admin views.', stack:'React / TypeScript / Leaflet / Recharts', detail:'The browser updates simulated buses from sample routes every second using shared React state. React Leaflet renders the maps, with OpenStreetMap tiles for students and drivers and CARTO tiles for admins.', note:'Prototype only. No live fleet feed or backend sync.', repo:'campus-transit', shots:[
  {file:'campus-transit', alt:'Student portal showing live shuttle positions on a map, route list and upcoming stops', w:1000, h:625},
  {file:'campus-transit-driver', alt:'Driver interface showing the next stop, the route map with the bus on it, seats taken and the report, stop and resume controls', w:1000, h:625},
  {file:'campus-transit-admin', alt:'Admin dashboard showing active bus, occupancy and alert counts above the fleet status table', w:1000, h:625},
 ]},
 {slug:'student-db-manager', title:'Student database manager', kind:'Desktop application', status:'Local application', summary:'A Python desktop app for school records, grades and attendance.', stack:'Python / Tkinter / Microsoft Access / pyodbc / pandas', detail:'The student view presents marks and attendance. Teachers can enter records and review class performance.', repo:'student-db-manager', shots:[]},
];
