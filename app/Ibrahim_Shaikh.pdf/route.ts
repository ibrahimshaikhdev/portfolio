import { NextRequest } from "next/server";

export const runtime = "nodejs";

// The same generated PDF bytes are served for both preview and download.
// Replace this endpoint with the original uploaded PDF in public/ when a
// binary-file upload is available.
const sections: Array<{ heading?: string; text?: string; bold?: boolean; size?: number; gap?: number }> = [
 {text:"IBRAHIM SHAIKH",bold:true,size:21,gap:5},
 {text:"Full Stack Developer",size:12,gap:3},
 {text:"Pune, India  |  +91-7020062288  |  ibrahimshaikh.eng@gmail.com",size:9,gap:15},
 {heading:"SUMMARY"},
 {text:"Full stack developer with 1 internship and 3 live projects. Comfortable building frontends with React.js, backends with Spring Boot and REST APIs, and working with MySQL.",gap:9},
 {heading:"SKILLS"},
 {text:"Languages: Python, Java, JavaScript"},
 {text:"Frontend: React.js   |   Backend: Spring Boot, REST APIs"},
 {text:"Databases: MySQL, MongoDB   |   Tools: Git",gap:9},
 {heading:"EXPERIENCE"},
 {text:"Python Developer Intern - Wexdi Software Services Pvt. Ltd.  |  Mar 2025 - Apr 2025",bold:true},
 {text:"Remote (Hyderabad)"},
 {text:"Built dynamic backend features (testimonials management, contact/inquiry forms, admin content controls) for a law firm's client-facing management portal using Python and MySQL."},
 {text:"Wrote Python automation scripts that cut manual operational effort by 30%; optimized backend query performance and secured data handling logic.",gap:9},
 {heading:"PROJECTS"},
 {text:"Autonomous Ops AI  |  Next.js, React.js, TypeScript, NestJS, MySQL (Prisma)",bold:true},
 {text:"Developed an n8n-style workflow-automation platform with a visual pipeline canvas and NestJS REST API; implemented JWT authentication, OTP password reset, sequential workflow execution, configurable nodes, and logs.",gap:4},
 {text:"AI Resume Analyzer  |  Java, Spring Boot, React.js, MySQL, Gemini API",bold:true},
 {text:"Built an ATS-style platform with Spring Boot REST API and React frontend, Gemini resume scoring, job-match suggestions, email verification, and password reset.",gap:4},
 {text:"Skin Disease Detection System  |  Python, PyTorch, Java, Spring Boot, React.js, MySQL",bold:true},
 {text:"Built a skin lesion classification system with Spring Boot gateway (JWT authentication, prediction history, analytics), React frontend, and Python/PyTorch inference service; approximately 92% validation accuracy across 25+ conditions.",gap:9},
 {heading:"EDUCATION"},
 {text:"B.E. Computer Engineering - NMIET, SPPU  |  2023 - Present"},
 {text:"HSC, Science - Shivbhumi Junior College, Pune  |  2022 - 2023"},
 {text:"SSC - Dnyandeep Vidyalaya, Talawade, Pune  |  2020 - 2021",gap:9},
 {heading:"CERTIFICATIONS"},
 {text:"Problem Solving (Intermediate) - HackerRank  |  Responsive Web Design - freeCodeCamp"}
];

function escapePdf(s:string) { return s.replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)"); }
function makePdf() {
  let y=802;
  const ops:string[]=[];
  const line=(text:string,size=9,bold=false) => {
    ops.push(`BT /F${bold?2:1} ${size} Tf 46 ${y.toFixed(1)} Td (${escapePdf(text)}) Tj ET`);
    y-=size+3;
  };
  const wrap=(value:string,size:number,bold:boolean)=>{
    const max=Math.floor(104*(9/size));
    const words=value.split(/\s+/);
    let current="";
    for(const w of words) {
      if(current && (current+" "+w).length>max){line(current,size,bold);current=w;}
      else current=current?current+" "+w:w;
    }
    if(current)line(current,size,bold);
  };
  for(const item of sections){
    if(item.heading){y-=6;line(item.heading,10,true);y-=1;}
    else if(item.text)wrap(item.text,item.size||8.7,!!item.bold);
    y-=item.gap||2;
  }
  const stream=ops.join("\n")+"\n";
  const objects=[
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    `<< /Length ${Buffer.byteLength(stream,"latin1")} >>\nstream\n${stream}endstream`
  ];
  let out="%PDF-1.4\n";
  const offsets=[0];
  for(let i=0;i<objects.length;i++){
    offsets.push(Buffer.byteLength(out,"latin1"));
    out+=`${i+1} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const start=Buffer.byteLength(out,"latin1");
  out+=`xref\n0 ${objects.length+1}\n0000000000 65535 f \n`;
  for(let i=1;i<offsets.length;i++)out+=`${String(offsets[i]).padStart(10,"0")} 00000 n \n`;
  out+=`trailer\n<< /Size ${objects.length+1} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF\n`;
  return Buffer.from(out,"latin1");
}
export function GET(req:NextRequest){
  const download=req.nextUrl.searchParams.get("download")==="1";
  return new Response(new Uint8Array(makePdf()),{
    headers:{
      "Content-Type":"application/pdf",
      "Content-Disposition":`${download?"attachment":"inline"}; filename="Ibrahim_Shaikh.pdf"`,
      "Cache-Control":"public, max-age=3600",
      "X-Content-Type-Options":"nosniff"
    }
  });
}
