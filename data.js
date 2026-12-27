// Fixed lists used by app.js: tabs, stages, skills, towns and the starter templates.
const TABS=[['home','Home'],['job-finder','Job Finder'],['applications','Applications'],['email','Email'],['templates','Templates'],['resume','Resume'],['agent','Agent']];
const STAGES=['Saved','Preparing','Applied','Interview','Offer','Closed'];
const SKILLS=['Wills and trusts drafting','Powers of attorney and health care proxies','Probate court filings','Estate administration','Trust administration','Inventories and accountings','Estate tax returns (706, MA M-706)','Gift tax returns (709)','Fiduciary income tax (1041)','Trust funding and asset transfers','Deeds and real estate','Guardianship and conservatorship','Medicaid and elder law planning','Client intake and communication','Calendars and deadlines','Signings and notary','WealthCounsel','iManage or document systems','E-filing','Word and Excel'];
const TOWNS={Boston:[42.36,-71.06],Worcester:[42.26,-71.8],Framingham:[42.28,-71.42],Topsfield:[42.64,-70.95],Duxbury:[42.04,-70.67],Newburyport:[42.81,-70.88],Millbury:[42.19,-71.76],Hyannis:[41.65,-70.28],Newton:[42.34,-71.21],Saugus:[42.46,-71.01],Canton:[42.16,-71.14],Walpole:[42.14,-71.25],Wellesley:[42.3,-71.29],Quincy:[42.25,-71],Concord:[42.46,-71.35],Providence:[41.82,-71.41],Manchester:[42.99,-71.46],Springfield:[42.1,-72.59],Lowell:[42.63,-71.32],Westborough:[42.27,-71.62],Shrewsbury:[42.3,-71.71],Plymouth:[41.96,-70.67],Braintree:[42.21,-71],Waltham:[42.38,-71.24],Cambridge:[42.37,-71.11],Marlborough:[42.35,-71.55],Needham:[42.28,-71.23],Burlington:[42.5,-71.2],Andover:[42.66,-71.14],Peabody:[42.53,-70.93],Natick:[42.28,-71.35],Hingham:[42.24,-70.89],Leominster:[42.53,-71.76],Medfield:[42.19,-71.31]};
const TYPES=['Paralegal','Trust administrator','Coordinator','Legal assistant','Other'];
const FIELDS={my_name:'Your name',past_firm:'Your last firm',my_title:'Your title there',my_phone:'Your phone',my_email:'Your email',years:'Years of experience',duties:'Two or three duties you handled',start_date:'When you can start',salary:'Your salary target',job_title:'Job title',company:'Company',location:'Job location',contact_name:'Contact name',contact_company:'Contact’s company',contact_role:'Contact’s role',applied_date:'Date you applied',proud_result:'Something you did well there',why_them:'Why this employer',topic:'What you talked about',times:'Times you are free',offer_salary:'Salary offered'};
const SIGN='\n\n{{my_name}}\n{{my_phone}}\n{{my_email}}';
const TEMPLATES=[
{id:'cover-paralegal',name:'Cover letter: trusts and estates paralegal',kind:'Cover letter',subject:'Application for {{job_title}}, {{my_name}}',body:`Dear {{contact_name}},

I am applying for the {{job_title}} position at {{company}}. I worked at {{past_firm}} as {{my_title}}, supporting a trusts and estates attorney, and I would like to keep building my career in this field.

In that role I handled {{duties}}. The work taught me to keep court and tax deadlines straight, to check documents closely before they reach a client, and to be patient and discreet with families at a hard time.

One thing I am proud of: {{proud_result}}.

{{company}} appeals to me because {{why_them}}. I can start {{start_date}}, and I would welcome the chance to talk about how I could help your attorneys and clients.

Sincerely,`+SIGN},
{id:'cover-trust',name:'Cover letter: trust administrator',kind:'Cover letter',subject:'Application for {{job_title}}, {{my_name}}',body:`Dear {{contact_name}},

I am writing to apply for the {{job_title}} role at {{company}} in {{location}}. My background is on the law firm side of trust work: at {{past_firm}} I was {{my_title}}, working under a trusts and estates attorney.

My responsibilities included {{duties}}. I understand how a trust document turns into day-to-day obligations, and I am comfortable being the person trustees, beneficiaries and financial institutions rely on for a clear answer.

I am interested in {{company}} because {{why_them}}. I am available to start {{start_date}}.

Thank you for your consideration.

Sincerely,`+SIGN},
{id:'apply-email',name:'Application email',kind:'Email',subject:'{{job_title}} application, {{my_name}}',body:`Dear {{contact_name}},

Please find attached my resume and cover letter for the {{job_title}} position at {{company}}. I worked under a trusts and estates attorney at {{past_firm}}, where I handled {{duties}}.

I can start {{start_date}} and would be glad to talk at any time that suits you.

Thank you,`+SIGN},
{id:'follow-up',name:'Follow up after applying',kind:'Email',subject:'Following up: {{job_title}} application',body:`Dear {{contact_name}},

I applied for the {{job_title}} position at {{company}} on {{applied_date}} and wanted to follow up. I remain very interested, and I believe my trusts and estates experience at {{past_firm}} is a good match for the work.

Is there anything else I can send that would be useful to you?

Thank you,`+SIGN},
{id:'thank-you',name:'Thank you after an interview',kind:'Email',subject:'Thank you, {{job_title}} interview',body:`Dear {{contact_name}},

Thank you for taking the time to meet with me about the {{job_title}} position. I especially enjoyed talking about {{topic}}, and I came away more interested in joining {{company}}.

Please let me know if you need anything further from me. I look forward to hearing about next steps.

Best regards,`+SIGN},
{id:'network',name:'Reach out to a former colleague',kind:'Email',subject:'Hello, and a quick question',body:`Hi {{contact_name}},

I hope you are well. I am looking for my next trusts and estates role and thought of you from my time at {{past_firm}}.

I am looking for paralegal or trust administration work and can start {{start_date}}. If you hear of a firm that is hiring, or know someone I should talk to, I would be grateful for an introduction. I am happy to send my resume.

Thank you, and I would love to catch up either way.`+SIGN},
{id:'intro-firm',name:'Introduce yourself to a firm (good for many people)',kind:'Email',subject:'Trusts and estates paralegal, available {{start_date}}',body:`Dear {{contact_name}},

I am looking for my next trusts and estates role and wanted to introduce myself to {{contact_company}}. I worked at {{past_firm}} under a trusts and estates attorney, where I handled {{duties}}.

If you expect to need paralegal or trust administration help, I would be glad to send my resume or talk for ten minutes. If someone else handles hiring, I would appreciate their name.

Thank you,`+SIGN},
{id:'reference',name:'Ask for a reference',kind:'Email',subject:'Would you be a reference for me?',body:`Dear {{contact_name}},

I am applying for the {{job_title}} position at {{company}} and wondered whether you would be willing to act as a reference. You know my work at {{past_firm}} first-hand, particularly {{duties}}.

If you are comfortable doing so, please tell me the best phone number and email to share. I will send you the job description so you have the context.

Thank you,`+SIGN},
{id:'recruiter',name:'Reply to a recruiter',kind:'Email',subject:'Re: {{job_title}}',body:`Hi {{contact_name}},

Thank you for getting in touch. I am open to trusts and estates roles. In short:

Experience: {{years}} years, including work under a trusts and estates attorney at {{past_firm}}
Salary target: {{salary}}
Available: {{start_date}}

I am free to talk {{times}}. Could you share the employer, the pay range and how many days are in the office?

Thanks,`+SIGN},
{id:'schedule',name:'Confirm an interview time',kind:'Email',subject:'Interview for {{job_title}}',body:`Dear {{contact_name}},

Thank you for the invitation to interview for the {{job_title}} position. I am available {{times}}.

Please let me know which time works, who I will be meeting, and whether I should bring anything with me.

Best regards,`+SIGN},
{id:'negotiate',name:'Discuss a salary offer',kind:'Email',subject:'{{job_title}} offer',body:`Dear {{contact_name}},

Thank you for offering me the {{job_title}} position. I am excited about joining {{company}}.

Before I accept, I would like to discuss the salary. Based on my trusts and estates experience and the pay I see for similar roles, I was hoping for {{salary}} rather than {{offer_salary}}. Is there room to move closer to that?

I am keen to find something that works for both of us.

Best regards,`+SIGN},
{id:'withdraw',name:'Withdraw an application',kind:'Email',subject:'{{job_title}} application',body:`Dear {{contact_name}},

Thank you for considering me for the {{job_title}} position. I have decided to withdraw my application. I appreciate your time and hope our paths cross again.

Best regards,`+SIGN}];
