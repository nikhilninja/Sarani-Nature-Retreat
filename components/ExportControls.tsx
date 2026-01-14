import React from 'react';
import { FormData } from '../types';
import HamburgerMenu from './HamburgerMenu';

interface Props {
  formData: FormData;
}

const ExportControls: React.FC<Props> = ({ formData }) => {
  const generateTextSummary = () => {
    let summary = `SARANI DDAC - INITIAL ASSESSMENT SUMMARY\n`;
    summary += `=========================================\n\n`;

    // Intro
    summary += `1. INTERVIEW & REGISTRATION\n`;
    summary += `--------------------------\n`;
    summary += `Interviewer: ${formData.intro.interviewerName}\n`;
    summary += `Date: ${formData.intro.interviewDate}\n`;
    summary += `Client Name: ${formData.personal.name}\n`;
    summary += `Client Age: ${formData.personal.age}\n`;
    summary += `\n`;

    // Substance Use
    summary += `3. SUBSTANCE USE\n`;
    summary += `----------------\n`;
    formData.substanceUse.substances.forEach(s => {
        if(s.duration || s.dose || s.remarks) {
             summary += `- ${s.substance}: Duration=${s.duration}, Dose=${s.dose}, Remarks=${s.remarks}\n`;
        }
    });
    summary += `\n`;
    
    summary += `Injection Use: ${formData.substanceUse.everInjected}\n`;
    if(formData.substanceUse.everInjected === 'Yes') {
        summary += `Duration: ${formData.substanceUse.injectionDuration} months\n`;
    }
    summary += `\n`;

    // Counselor Notes
    summary += `9. COUNSELOR'S NOTES\n`;
    summary += `--------------------\n`;
    summary += `Drug Use Issues:\n${formData.notes.drugUseIssues}\n\n`;
    summary += `Psychosocial Issues:\n${formData.notes.psychosocialIssues}\n\n`;
    summary += `Occupational Issues:\n${formData.notes.occupationalIssues}\n\n`;
    summary += `Barriers to Recovery:\n${formData.notes.barriersToRecovery}\n\n`;
    summary += `Rehabilitation Plan:\n${formData.notes.rehabPlan}\n\n`;

    return summary;
  };

  const downloadFile = (content: string, fileName: string, contentType: string) => {
    const blob = new Blob([content], { type: contentType });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(a.href);
  };
  
  const handleDownloadTxt = () => {
    const summary = generateTextSummary();
    const clientName = formData.personal.name.replace(/ /g, '_') || 'client';
    const date = new Date().toISOString().split('T')[0];
    downloadFile(summary, `${clientName}_Assessment_${date}.txt`, 'text/plain;charset=utf-8');
  };

  const handleDownloadCsv = () => {
      let headers = ['client_name', 'age', 'sex'];
      let values = [
          `"${formData.personal.name}"`, 
          `"${formData.personal.age}"`,
          `"${formData.personal.sex}"`
      ];

      formData.substanceUse.substances.forEach(s => {
          headers.push(`${s.substance.toLowerCase().replace(/[\s,()]/g, '_')}_duration`);
          headers.push(`${s.substance.toLowerCase().replace(/[\s,()]/g, '_')}_dose`);
          values.push(`"${s.duration}"`);
          values.push(`"${s.dose}"`);
      });

      headers.push('counselor_plan');
      values.push(`"${formData.notes.rehabPlan.replace(/"/g, '""')}"`);

      const csvContent = `${headers.join(',')}\n${values.join(',')}`;
      const clientName = formData.personal.name.replace(/ /g, '_') || 'client';
      const date = new Date().toISOString().split('T')[0];
      downloadFile(csvContent, `${clientName}_Assessment_Data_${date}.csv`, 'text/csv;charset=utf-s8');
  };

  const handleDownloadJson = () => {
    const jsonContent = JSON.stringify(formData, null, 2);
    const clientName = formData.personal.name.replace(/ /g, '_') || 'client';
    const date = new Date().toISOString().split('T')[0];
    downloadFile(jsonContent, `${clientName}_Assessment_Data_${date}.json`, 'application/json;charset=utf-8');
  };

  const generateHtmlSummary = () => {
    let detailsHtml = '';

    const renderValue = (value: any) => {
      if (typeof value === 'boolean') return value ? 'Yes' : 'No';
      if (value === '' || value === null || value === undefined) return '<em>N/A</em>';
      return String(value).replace(/</g, '&lt;').replace(/>/g, '&gt;');
    };
    
    // Custom rendering logic for specific sections
    const introHtml = Object.entries(formData.intro).map(([key, value]) => `<li><strong>${key.replace(/([A-Z])/g, ' $1').trim()}:</strong> ${renderValue(value)}</li>`).join('');
    const personalHtml = Object.entries(formData.personal).map(([key, value]) => `<li><strong>${key.replace(/([A-Z])/g, ' $1').trim()}:</strong> ${renderValue(value)}</li>`).join('');
    const substanceTable = formData.substanceUse.substances
      .filter(s => s.duration || s.currentUse || s.pattern || s.dose || s.remarks)
      .map(s => `<tr><td>${s.substance}</td><td>${renderValue(s.duration)}</td><td>${renderValue(s.currentUse)}</td><td>${renderValue(s.pattern)}</td><td>${renderValue(s.dose)}</td><td>${renderValue(s.remarks)}</td></tr>`)
      .join('');
    
    const html = `
      <html>
        <head>
          <title>Assessment Summary for ${formData.personal.name || 'Client'}</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; margin: 2rem; line-height: 1.5; color: #333; }
            h1, h2, h3 { color: #111; border-bottom: 1px solid #ddd; padding-bottom: 0.5rem; }
            h1 { font-size: 2rem; }
            h2 { font-size: 1.5rem; margin-top: 2rem; }
            table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
            th, td { border: 1px solid #ccc; padding: 0.75rem; text-align: left; }
            th { background-color: #f2f2f2; font-weight: bold; }
            ul { list-style-type: none; padding-left: 0; }
            li { background-color: #f9f9f9; border: 1px solid #eee; padding: 0.5rem; margin-bottom: 0.5rem; border-radius: 4px; }
            strong { color: #555; }
            em { color: #888; }
            @media print {
              body { margin: 1in; }
              button { display: none; }
            }
          </style>
        </head>
        <body>
          <h1>SARANI DDAC - Initial Assessment Summary</h1>
          
          <h2>1. Interview & Registration</h2><ul>${introHtml}</ul>
          <h2>2. Personal & Socio-Demographic Profile</h2><ul>${personalHtml}</ul>
          
          <h2>3. Details of Substance Use</h2>
          <h3>Pattern of Substance Use</h3>
          <table>
            <thead><tr><th>Substance</th><th>Duration</th><th>Current Use</th><th>Pattern</th><th>Dose</th><th>Remarks</th></tr></thead>
            <tbody>${substanceTable || `<tr><td colspan="6"><em>No substance use details provided.</em></td></tr>`}</tbody>
          </table>
          <h3>Injection Use</h3>
          <ul>
            <li><strong>Ever Injected:</strong> ${renderValue(formData.substanceUse.everInjected)}</li>
            ${formData.substanceUse.everInjected === 'Yes' ? `
              <li><strong>Injection Duration (months):</strong> ${renderValue(formData.substanceUse.injectionDuration)}</li>
              <li><strong>Injecting in Last 3 Months:</strong> ${renderValue(formData.substanceUse.injectingLast3Months)}</li>
              <li><strong>Injecting Frequency Last Month:</strong> ${renderValue(formData.substanceUse.injectingFrequencyLastMonth)}</li>
            ` : ''}
          </ul>

          <h2>9. Counsellor's Notes & Plan</h2>
          <h3>Drug Use Issues</h3><p>${renderValue(formData.notes.drugUseIssues)}</p>
          <h3>Psycho-social Issues</h3><p>${renderValue(formData.notes.psychosocialIssues)}</p>
          <h3>Occupational Issues</h3><p>${renderValue(formData.notes.occupationalIssues)}</p>
          <h3>Facilitating factors and Barriers to recovery</h3><p>${renderValue(formData.notes.barriersToRecovery)}</p>
          <h3>Plan for Further Management and Psychosocial Rehabilitation</h3><p>${renderValue(formData.notes.rehabPlan)}</p>

        </body>
      </html>
    `;
    return html;
  };
  
  const handlePrintPdf = () => {
    const htmlSummary = generateHtmlSummary();
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(htmlSummary);
      printWindow.document.close();
      printWindow.focus();
      setTimeout(() => {
        printWindow.print();
      }, 250);
    }
  };

  const TxtIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 1h8v2H6V5zm0 4h8v2H6V9zm0 4h5v2H6v-2z" clipRule="evenodd" />
    </svg>
  );

  const CsvIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" viewBox="0 0 20 20" fill="currentColor">
      <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
      <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 001 1h2a1 1 0 100-2H8a1 1 0 00-1 1zm-1 5a1 1 0 100 2h6a1 1 0 100-2H6z" clipRule="evenodd" />
    </svg>
  );
  
  const JsonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 2a1 1 0 00-1 1v1a1 1 0 002 0V3a1 1 0 00-1-1zM4 2a1 1 0 00-1 1v1a1 1 0 002 0V3a1 1 0 00-1-1zm12 0a1 1 0 00-1 1v1a1 1 0 002 0V3a1 1 0 00-1-1zM4.707 6.707a1 1 0 00-1.414 0L2 8.02V10a1 1 0 001 1h1.98l1.293-1.293a1 1 0 000-1.414L4.707 6.707zm-1.414 6.586a1 1 0 000 1.414L4.586 16H6a1 1 0 001-1v-1.98l-1.293-1.293a1 1 0 00-1.414 0zM15.293 6.707a1 1 0 000 1.414L16.586 9.414 18 8.02V10a1 1 0 01-1 1h-1.98l-1.293-1.293a1 1 0 010-1.414zM13.414 14.707a1 1 0 001.414 0L16.293 16H18a1 1 0 001-1v-1.98l-1.293-1.293a1 1 0 00-1.414 0z" clipRule="evenodd" />
    </svg>
  );
  
  const PdfIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M4 2a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V4a2 2 0 00-2-2H4zm4 2a1 1 0 00-1 1v2a1 1 0 001 1h2a1 1 0 001-1V5a1 1 0 00-1-1H8zm-1 6a1 1 0 011-1h4a1 1 0 110 2H8a1 1 0 01-1-1zm1 3a1 1 0 100 2h4a1 1 0 100-2H8z" clipRule="evenodd" />
    </svg>
  );

  const menuItems = [
    {
      label: 'Download Summary (.txt)',
      onClick: handleDownloadTxt,
      icon: <TxtIcon />,
      className: 'text-emerald-300'
    },
    {
      label: 'Export for Sheets (.csv)',
      onClick: handleDownloadCsv,
      icon: <CsvIcon />,
      className: 'text-sky-300'
    },
    {
      label: 'Export as JSON (.json)',
      onClick: handleDownloadJson,
      icon: <JsonIcon />,
      className: 'text-amber-300'
    },
    {
      label: 'Print / Save as PDF',
      onClick: handlePrintPdf,
      icon: <PdfIcon />,
      className: 'text-rose-300'
    }
  ];

  return (
    <div className="bg-slate-800/80 backdrop-blur-sm sticky bottom-0 z-10 p-4 border-t border-slate-700 shadow-lg">
      <div className="container mx-auto flex items-center justify-end">
         <HamburgerMenu items={menuItems} />
      </div>
    </div>
  );
};

export default ExportControls;
