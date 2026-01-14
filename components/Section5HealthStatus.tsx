
import React from 'react';
import Card from './Card';
import FormField from './FormField';
import RadioGroup from './RadioGroup';
import { FormData } from '../types';
import { tooltips } from '../constants';

interface Props {
  formData: FormData['health'];
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

const Section5HealthStatus: React.FC<Props> = ({ formData, handleChange }) => {
  return (
    <Card title="5. HIV, Hepatitis B (HBV) and Hepatitis C (HCV) status">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
        <RadioGroup legend="Have you ever undergone HIV testing?" name="health.hivTest" value={formData.hivTest} options={['Yes', 'No', 'Not sure']} onChange={handleChange} />
        <RadioGroup legend="Are you aware of your HIV status?" name="health.hivAware" value={formData.hivAware} options={['Yes', 'No', 'Not sure']} onChange={handleChange} />
        <FormField label="Time since last HIV test (in months)" name="health.lastHivTest" value={formData.lastHivTest} onChange={handleChange} type="number" tooltipText={tooltips['health.lastHivTest']} />

        <RadioGroup legend="Have you ever undergone HBV testing?" name="health.hbvTest" value={formData.hbvTest} options={['Yes', 'No', 'Not sure']} onChange={handleChange} />
        <RadioGroup legend="Have you ever undergone HCV testing?" name="health.hcvTest" value={formData.hcvTest} options={['Yes', 'No', 'Not sure']} onChange={handleChange} />
        
        <RadioGroup legend="HIV status (if voluntarily willing to disclose)" name="health.hivStatus" value={formData.hivStatus} options={['Positive', 'Negative']} onChange={handleChange} />

        {formData.hivStatus === 'Positive' && (
          <>
            <RadioGroup legend="Are you registered with ART Centre?" name="health.registeredART" value={formData.registeredART} options={['Yes', 'No']} onChange={handleChange} />
            <RadioGroup legend="Are you currently on ART?" name="health.onART" value={formData.onART} options={['Yes', 'No']} onChange={handleChange} />
          </>
        )}
      </div>
    </Card>
  );
};

export default Section5HealthStatus;
