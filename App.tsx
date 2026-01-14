
import React, { useState } from 'react';
import { initialFormData } from './constants';
import { FormData, SubstanceUse } from './types';
import Header from './components/Header';
import Section1Intro from './components/Section1Intro';
import Section2Personal from './components/Section2Personal';
import Section3SubstanceUse from './components/Section3SubstanceUse';
import Section4SexualHistory from './components/Section4SexualHistory';
import Section5HealthStatus from './components/Section5HealthStatus';
import Section6Complications from './components/Section6Complications';
import Section7Psychosocial from './components/Section7Psychosocial';
import Section8Motivation from './components/Section8Motivation';
import Section9CounselorNotes from './components/Section9CounselorNotes';
import ExportControls from './components/ExportControls';

const App: React.FC = () => {
  const [formData, setFormData] = useState<FormData>(initialFormData);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const [section, field] = name.split('.');

    if (type === 'checkbox') {
        const { checked } = e.target as HTMLInputElement;
        setFormData(prev => ({
            ...prev,
            [section]: {
                // @ts-ignore
                ...prev[section],
                [field]: checked
            }
        }));
    } else {
        setFormData(prev => ({
            ...prev,
            [section]: {
                // @ts-ignore
                ...prev[section],
                [field]: value
            }
        }));
    }
  };

  const handleSubstanceChange = (index: number, field: keyof SubstanceUse, value: string) => {
      const updatedSubstances = [...formData.substanceUse.substances];
      updatedSubstances[index] = { ...updatedSubstances[index], [field]: value };
      setFormData(prev => ({
          ...prev,
          substanceUse: {
              ...prev.substanceUse,
              substances: updatedSubstances,
          }
      }));
  };
  
  const handleInjectionChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const field = name.split('.')[1];
    setFormData(prev => ({
        ...prev,
        substanceUse: {
            ...prev.substanceUse,
            [field]: value,
        }
    }));
  };

  return (
    <div className="min-h-screen bg-slate-900 text-gray-200 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8 space-y-8">
        <Section1Intro formData={formData.intro} handleChange={handleChange} />
        <Section2Personal formData={formData.personal} handleChange={handleChange} />
        <Section3SubstanceUse
            substanceUseData={formData.substanceUse}
            handleSubstanceChange={handleSubstanceChange}
            handleInjectionChange={handleInjectionChange}
        />
        <Section4SexualHistory formData={formData.sexualHistory} handleChange={handleChange} />
        <Section5HealthStatus formData={formData.health} handleChange={handleChange} />
        <Section6Complications formData={formData.complications} handleChange={handleChange} />
        <Section7Psychosocial formData={formData.psychosocial} handleChange={handleChange} />
        <Section8Motivation formData={formData.motivation} setFormData={setFormData} />
        <Section9CounselorNotes formData={formData.notes} handleChange={handleChange} />
      </main>
      <ExportControls formData={formData} />
    </div>
  );
};

export default App;
