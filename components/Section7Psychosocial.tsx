
import React from 'react';
import Card from './Card';
import FormField from './FormField';
import { FormData } from '../types';
import { tooltips } from '../constants';

interface Props {
  formData: FormData['psychosocial'];
  handleChange: (e: React.ChangeEvent<HTMLTextAreaElement | HTMLSelectElement>) => void;
}

const Section7Psychosocial: React.FC<Props> = ({ formData, handleChange }) => {
  return (
    <Card title="7. Psychosocial Status">
      <h3 className="text-lg font-semibold text-sky-400 mb-4">8.2 Psycho-social Support</h3>
      <div className="space-y-4">
        <FormField label="Relationship with family members" name="psychosocial.familySupport" value={formData.familySupport} onChange={handleChange} as="textarea" tooltipText={tooltips['psychosocial.familySupport']} />
        <FormField label="Relationship with spouse" name="psychosocial.spouseSupport" value={formData.spouseSupport} onChange={handleChange} as="textarea" tooltipText={tooltips['psychosocial.spouseSupport']} />
        <FormField label="Relationship with non-drug using friends" name="psychosocial.friendsSupport" value={formData.friendsSupport} onChange={handleChange} as="textarea" tooltipText={tooltips['psychosocial.friendsSupport']} />
      </div>

      <h3 className="text-lg font-semibold text-sky-400 mt-8 mb-4">8.3 Source of Financial Support</h3>
      <div>
        <label htmlFor="psychosocial.financialSource" className="block text-sm font-medium text-slate-300">Primary Source</label>
        <select id="psychosocial.financialSource" name="psychosocial.financialSource" value={formData.financialSource} onChange={handleChange} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-gray-200 focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm">
            <option value="">Select source...</option>
            <option value="Own legal earning">Own legal earning</option>
            <option value="Own earning through illegal activities">Own earning through illegal activities</option>
            <option value="Family earning">Family earning</option>
            <option value="Friends">Friends</option>
            <option value="Others">Others (please specify)</option>
        </select>
      </div>
    </Card>
  );
};

export default Section7Psychosocial;
