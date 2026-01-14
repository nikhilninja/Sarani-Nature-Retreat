
import React from 'react';
import Card from './Card';
import FormField from './FormField';
import RadioGroup from './RadioGroup';
import { FormData } from '../types';
import { tooltips } from '../constants';

interface Props {
  formData: FormData['personal'];
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
}

const Section2Personal: React.FC<Props> = ({ formData, handleChange }) => {
  return (
    <Card title="2. Personal & Socio-Demographic Profile">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <FormField label="Client ID" name="personal.clientId" value={formData.clientId} onChange={handleChange} required tooltipText={tooltips['personal.clientId']} />
        <FormField label="Name" name="personal.name" value={formData.name} onChange={handleChange} required tooltipText={tooltips['personal.name']} />
        <FormField label="Father's / Husband's / Mother's Name" name="personal.guardianName" value={formData.guardianName} onChange={handleChange} tooltipText={tooltips['personal.guardianName']} />
        <FormField label="Age (Years)" name="personal.age" value={formData.age} onChange={handleChange} type="number" tooltipText={tooltips['personal.age']} />

        <RadioGroup
            legend="Sex"
            name="personal.sex"
            value={formData.sex}
            options={['M', 'F', 'Other']}
            onChange={handleChange}
        />

        <FormField label="Address" name="personal.address" value={formData.address} onChange={handleChange} as="textarea" rows={3} tooltipText={tooltips['personal.address']} />
        <FormField label="Phone Number" name="personal.phone" value={formData.phone} onChange={handleChange} tooltipText={tooltips['personal.phone']} />
        <FormField label="Alternate Number" name="personal.altPhone" value={formData.altPhone} onChange={handleChange} tooltipText={tooltips['personal.altPhone']} />
        
        <div>
          <label htmlFor="personal.maritalStatus" className="block text-sm font-medium text-slate-300">Marital Status</label>
          <select id="personal.maritalStatus" name="personal.maritalStatus" value={formData.maritalStatus} onChange={handleChange} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-gray-200 focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm transition duration-150">
            <option value="">Select status...</option>
            <option value="Married and staying together">Married and staying together</option>
            <option value="Staying together without getting married">Staying together without getting married</option>
            <option value="Never married">Never married</option>
            <option value="Divorced">Divorced</option>
            <option value="Separated">Separated</option>
            <option value="Widower">Widower</option>
            <option value="Not Known">Not Known</option>
          </select>
        </div>

        <div>
          <label htmlFor="personal.education" className="block text-sm font-medium text-slate-300">Education (Years of school)</label>
          <select id="personal.education" name="personal.education" value={formData.education} onChange={handleChange} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-gray-200 focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm transition duration-150">
            <option value="">Select education...</option>
            <option value="Illiterate">Illiterate</option>
            <option value="Primary School (5 years)">Primary School (5 years)</option>
            <option value="Middle School (8 years)">Middle School (8 years)</option>
            <option value="Higher school (10 years)">Higher school (10 years)</option>
            <option value="Intermediate/Diploma (12 years)">Intermediate/Diploma (12 years)</option>
            <option value="Graduate (13 years)">Graduate (13 years)</option>
            <option value="Postgraduate (15 years)">Postgraduate (15 years)</option>
            <option value="Professional Degree">Professional Degree</option>
            <option value="Others">Others</option>
          </select>
        </div>
        
        <FormField label="Occupation" name="personal.occupation" value={formData.occupation} onChange={handleChange} tooltipText={tooltips['personal.occupation']} />
        <FormField label="Brief Occupational History" name="personal.occupationHistory" value={formData.occupationHistory} as="textarea" tooltipText={tooltips['personal.occupationHistory']} />
      </div>
    </Card>
  );
};

export default Section2Personal;
