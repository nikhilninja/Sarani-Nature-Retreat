
import React from 'react';
import Card from './Card';
import FormField from './FormField';
import { FormData, AbstinenceAttempt } from '../types';
import { tooltips } from '../constants';

interface Props {
  formData: FormData['motivation'];
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
}

const Section8Motivation: React.FC<Props> = ({ formData, setFormData }) => {
  const handleAttemptChange = (index: number, field: keyof AbstinenceAttempt, value: string) => {
    const newAttempts = [...formData.attempts];
    newAttempts[index] = { ...newAttempts[index], [field]: value };
    setFormData(prev => ({ ...prev, motivation: { ...prev.motivation, attempts: newAttempts } }));
  };

  const addAttempt = () => {
    const newAttempt: AbstinenceAttempt = { year: '', duration: '', helpType: '', relapseReason: '' };
    setFormData(prev => ({ ...prev, motivation: { ...prev.motivation, attempts: [...prev.motivation.attempts, newAttempt] } }));
  };

  const removeAttempt = (index: number) => {
    const newAttempts = formData.attempts.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, motivation: { ...prev.motivation, attempts: newAttempts } }));
  };

  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      const field = name.split('.')[1];
      setFormData(prev => ({...prev, motivation: {...prev.motivation, [field]: value}}));
  }

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      const field = name.split('.')[1];
      setFormData(prev => ({...prev, motivation: {...prev.motivation, [field]: value}}));
  }

  return (
    <Card title="8. Abstinence Attempts & Motivation">
      <fieldset>
        <legend className="block text-sm font-medium text-slate-300">Ever attempted to give up drug use?</legend>
        <div className="mt-2 flex space-x-4">
            {['Yes', 'No'].map(val => (
                <label key={val} className="inline-flex items-center">
                    <input type="radio" className="form-radio text-sky-500 bg-slate-600" name="motivation.everAttemptedAbstinence" value={val} checked={formData.everAttemptedAbstinence === val} onChange={handleRadioChange} />
                    <span className="ml-2 text-slate-200">{val}</span>
                </label>
            ))}
        </div>
      </fieldset>

      {formData.everAttemptedAbstinence === 'Yes' && (
        <div className="mt-4">
          <h3 className="text-lg font-semibold text-sky-400 my-4">Details of previous abstinence attempts</h3>
          <div className="space-y-4">
            {formData.attempts.map((attempt, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-5 gap-4 p-4 border border-slate-700 rounded-lg bg-slate-900/50 relative">
                <input type="text" placeholder="Year" value={attempt.year} onChange={e => handleAttemptChange(index, 'year', e.target.value)} className="md:col-span-1 bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-sm" aria-label={`Year for attempt ${index + 1}`} />
                <input type="text" placeholder="Duration (months)" value={attempt.duration} onChange={e => handleAttemptChange(index, 'duration', e.target.value)} className="md:col-span-1 bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-sm" aria-label={`Duration for attempt ${index + 1}`} />
                <input type="text" placeholder="Type of help/intervention" value={attempt.helpType} onChange={e => handleAttemptChange(index, 'helpType', e.target.value)} className="md:col-span-1 bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-sm" aria-label={`Type of help for attempt ${index + 1}`}/>
                <input type="text" placeholder="Reasons of relapse" value={attempt.relapseReason} onChange={e => handleAttemptChange(index, 'relapseReason', e.target.value)} className="md:col-span-1 bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-sm" aria-label={`Reason for relapse for attempt ${index + 1}`}/>
                <button onClick={() => removeAttempt(index)} className="md:col-span-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition-colors duration-150 h-full" aria-label={`Remove attempt ${index + 1}`}>Remove</button>
              </div>
            ))}
          </div>
          <button onClick={addAttempt} className="mt-4 bg-sky-600 hover:bg-sky-700 text-white font-bold py-2 px-4 rounded transition-colors duration-150">Add Attempt</button>
        </div>
      )}

      <div className="mt-6">
        <FormField label="Reasons for wanting to abstain" name="motivation.reasonsToAbstain" value={formData.reasonsToAbstain} onChange={handleTextChange} as="textarea" tooltipText={tooltips['motivation.reasonsToAbstain']} />
      </div>

      <div className="mt-6">
        <fieldset>
            <legend className="block text-sm font-medium text-slate-300">Overall grading of motivation</legend>
            <div className="mt-2 flex space-x-4">
                {['Good', 'Fair', 'Poor'].map(val => (
                    <label key={val} className="inline-flex items-center">
                        <input type="radio" className="form-radio text-sky-500 bg-slate-600" name="motivation.motivationGrade" value={val} checked={formData.motivationGrade === val} onChange={handleRadioChange} />
                        <span className="ml-2 text-slate-200">{val}</span>
                    </label>
                ))}
            </div>
        </fieldset>
      </div>
    </Card>
  );
};

export default Section8Motivation;
