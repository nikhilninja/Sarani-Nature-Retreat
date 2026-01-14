
import React from 'react';
import Card from './Card';
import FormField from './FormField';
import { FormData } from '../types';
import { tooltips } from '../constants';

interface Props {
  formData: FormData['notes'];
  handleChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

const Section9CounselorNotes: React.FC<Props> = ({ formData, handleChange }) => {
  return (
    <Card title="9. Counsellor's Notes & Plan">
      <div className="space-y-4">
        <FormField label="11.1 Drugs Use Issues" name="notes.drugUseIssues" value={formData.drugUseIssues} onChange={handleChange} as="textarea" rows={4} tooltipText={tooltips['notes.drugUseIssues']} />
        <FormField label="11.2 Psycho-social Issues" name="notes.psychosocialIssues" value={formData.psychosocialIssues} onChange={handleChange} as="textarea" rows={4} tooltipText={tooltips['notes.psychosocialIssues']} />
        <FormField label="11.3 Occupational Issues" name="notes.occupationalIssues" value={formData.occupationalIssues} onChange={handleChange} as="textarea" rows={4} tooltipText={tooltips['notes.occupationalIssues']} />
        <FormField label="11.4 Facilitating factors and Barriers to recovery" name="notes.barriersToRecovery" value={formData.barriersToRecovery} onChange={handleChange} as="textarea" rows={4} tooltipText={tooltips['notes.barriersToRecovery']} />
        <FormField label="12. Plan for Further Management and Psychosocial Rehabilitation" name="notes.rehabPlan" value={formData.rehabPlan} onChange={handleChange} as="textarea" rows={4} tooltipText={tooltips['notes.rehabPlan']} />
      </div>
    </Card>
  );
};

export default Section9CounselorNotes;
