
import React from 'react';
import Card from './Card';
import FormField from './FormField';
import { FormData } from '../types';
import { tooltips } from '../constants';

interface Props {
  formData: FormData['intro'];
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

const Section1Intro: React.FC<Props> = ({ formData, handleChange }) => {
  return (
    <Card title="1. Interview & Registration Details">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="Name of Interviewer" name="intro.interviewerName" value={formData.interviewerName} onChange={handleChange} tooltipText={tooltips['intro.interviewerName']} />
        <FormField label="Date of Interview" name="intro.interviewDate" value={formData.interviewDate} onChange={handleChange} type="date" tooltipText={tooltips['intro.interviewDate']} />
        <div>
          <label htmlFor="intro.referralSource" className="block text-sm font-medium text-slate-300">Source of Referral</label>
          <select id="intro.referralSource" name="intro.referralSource" value={formData.referralSource} onChange={handleChange} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-gray-200 focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm transition duration-150">
            <option value="">Select source...</option>
            <option value="Self">Self</option>
            <option value="Family">Family</option>
            <option value="Friends">Friends</option>
            <option value="Private Practitioner">Private Practitioner</option>
            <option value="Hospital/Health Centre Referral">Hospital/Health Centre Referral</option>
            <option value="National Drug De-addiction Helpline">National Drug De-addiction Helpline</option>
            <option value="Awareness Programme">Awareness Programme</option>
            <option value="Recovered User">Recovered User</option>
            <option value="Other">Other sources</option>
          </select>
        </div>
        {formData.referralSource === 'Other' && (
          <FormField label="Specify Other Source" name="intro.referralSourceOther" value={formData.referralSourceOther} onChange={handleChange} tooltipText={tooltips['intro.referralSourceOther']} />
        )}
        <FormField label="Accompanied by" name="intro.accompaniedBy" value={formData.accompaniedBy} onChange={handleChange} tooltipText={tooltips['intro.accompaniedBy']} />
        <FormField label="Client Registration Number" name="intro.clientRegNo" value={formData.clientRegNo} onChange={handleChange} tooltipText={tooltips['intro.clientRegNo']} />
        <FormField label="Date of Registration" name="intro.dateOfReg" value={formData.dateOfReg} onChange={handleChange} type="date" tooltipText={tooltips['intro.dateOfReg']} />
      </div>
    </Card>
  );
};

export default Section1Intro;
