
import React from 'react';
import Card from './Card';
import FormField from './FormField';
import { FormData } from '../types';
import { tooltips } from '../constants';

interface Props {
  formData: FormData['complications'];
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

const CheckboxField: React.FC<{
  label: string;
  name: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  detailsName: string;
  detailsValue: string;
  onDetailsChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  detailsTooltipText?: string;
}> = ({ label, name, checked, onChange, detailsName, detailsValue, onDetailsChange, detailsTooltipText }) => {
    const detailsId = `${name.replace(/\./g, '-')}-details-container`;
    return (
        <div className="col-span-1 md:col-span-2 bg-slate-900/50 p-4 rounded-lg border border-slate-700">
            <label className="inline-flex items-center">
                <input 
                    type="checkbox" 
                    className="form-checkbox h-5 w-5 rounded text-sky-500 bg-slate-600 border-slate-500 focus:ring-sky-500" 
                    name={name} 
                    checked={checked} 
                    onChange={onChange}
                    aria-controls={detailsId}
                    aria-expanded={checked}
                />
                <span className="ml-3 text-base font-medium text-slate-200">{label}</span>
            </label>
            {checked && (
                <div className="mt-4" id={detailsId}>
                    <FormField label="Details" name={detailsName} value={detailsValue} onChange={onDetailsChange} as="textarea" tooltipText={detailsTooltipText} />
                </div>
            )}
        </div>
    );
};

const Section6Complications: React.FC<Props> = ({ formData, handleChange }) => {
  return (
    <Card title="6. Complications Due to Drug Use">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <CheckboxField 
          label="Psychological" 
          name="complications.psychological" 
          checked={formData.psychological} 
          onChange={handleChange}
          detailsName="complications.psychologicalDetails"
          detailsValue={formData.psychologicalDetails}
          onDetailsChange={handleChange}
          detailsTooltipText={tooltips['complications.psychologicalDetails']}
        />
        <CheckboxField 
          label="Marital" 
          name="complications.marital" 
          checked={formData.marital} 
          onChange={handleChange}
          detailsName="complications.maritalDetails"
          detailsValue={formData.maritalDetails}
          onDetailsChange={handleChange}
          detailsTooltipText={tooltips['complications.maritalDetails']}
        />
        <CheckboxField 
          label="Familial" 
          name="complications.familial" 
          checked={formData.familial} 
          onChange={handleChange}
          detailsName="complications.familialDetails"
          detailsValue={formData.familialDetails}
          onDetailsChange={handleChange}
          detailsTooltipText={tooltips['complications.familialDetails']}
        />
        <CheckboxField 
          label="Occupational" 
          name="complications.occupational" 
          checked={formData.occupational} 
          onChange={handleChange}
          detailsName="complications.occupationalDetails"
          detailsValue={formData.occupationalDetails}
          onDetailsChange={handleChange}
          detailsTooltipText={tooltips['complications.occupationalDetails']}
        />
        <div className="col-span-1 md:col-span-2">
            <FormField label="Financial Details" name="complications.financialDetails" value={formData.financialDetails} onChange={handleChange} as="textarea" tooltipText={tooltips['complications.financialDetails']} />
        </div>
        <div className="col-span-1 md:col-span-2">
            <FormField label="Legal Details" name="complications.legalDetails" value={formData.legalDetails} onChange={handleChange} as="textarea" tooltipText={tooltips['complications.legalDetails']} />
        </div>
      </div>
    </Card>
  );
};

export default Section6Complications;
