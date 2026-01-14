
import React from 'react';
import Card from './Card';
import FormField from './FormField';
import RadioGroup from './RadioGroup';
import { FormData } from '../types';
import { tooltips } from '../constants';

interface Props {
  formData: FormData['sexualHistory'];
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Section4SexualHistory: React.FC<Props> = ({ formData, handleChange }) => {
  return (
    <Card title="4. Sexual History">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <RadioGroup legend="Currently sexually active (last 1 month)" name="sexualHistory.sexuallyActive" value={formData.sexuallyActive} options={['Yes', 'No']} onChange={handleChange} />
        <FormField label="Age at sexual debut (in years)" name="sexualHistory.ageAtDebut" value={formData.ageAtDebut} onChange={handleChange} type="number" tooltipText={tooltips['sexualHistory.ageAtDebut']} />
        
        <RadioGroup legend="History of: Paid sex" name="sexualHistory.paidSex" value={formData.paidSex} options={['Yes', 'No']} onChange={handleChange} />
        <RadioGroup legend="History of: Had sex in exchange of money / drugs" name="sexualHistory.sexForMoney" value={formData.sexForMoney} options={['Yes', 'No']} onChange={handleChange} />
        
        <h3 className="text-lg font-semibold text-sky-400 col-span-full mt-4">Condom use during last sex act</h3>

        <RadioGroup legend="Regular Partner / spouse" name="sexualHistory.condomUseRegular" value={formData.condomUseRegular} options={['Yes', 'No']} onChange={handleChange} />
        <RadioGroup legend="Irregular / casual partner" name="sexualHistory.condomUseIrregular" value={formData.condomUseIrregular} options={['Yes', 'No']} onChange={handleChange} />
        <RadioGroup legend="Female Sex Worker" name="sexualHistory.condomUseFSW" value={formData.condomUseFSW} options={['Yes', 'No']} onChange={handleChange} />
        <RadioGroup legend="Paying Partner" name="sexualHistory.condomUsePaying" value={formData.condomUsePaying} options={['Yes', 'No']} onChange={handleChange} />
        <RadioGroup legend="Same sex partner" name="sexualHistory.condomUseSameSex" value={formData.condomUseSameSex} options={['Yes', 'No']} onChange={handleChange} />
      </div>
    </Card>
  );
};

export default Section4SexualHistory;
