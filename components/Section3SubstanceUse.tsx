
import React from 'react';
import Card from './Card';
import RadioGroup from './RadioGroup';
import { SubstanceUse as SubstanceUseType, FormData } from '../types';

interface Props {
  substanceUseData: FormData['substanceUse'];
  handleSubstanceChange: (index: number, field: keyof SubstanceUseType, value: string) => void;
  handleInjectionChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

const columnLabels: { [key: string]: string } = {
  duration: 'Duration of Use',
  currentUse: 'Current Use',
  pattern: 'Current Pattern of Use',
  dose: 'Usual Dose',
  remarks: 'Remarks (features of dependence)',
};


const Section3SubstanceUse: React.FC<Props> = ({ substanceUseData, handleSubstanceChange, handleInjectionChange }) => {
  return (
    <Card title="3. Details of Substance Use">
      <h3 className="text-lg font-semibold text-sky-400 mb-4">4.1 Pattern of Substance Use</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-600">
          <caption className="sr-only">Details of substance use patterns, including duration, current use, pattern, dose, and remarks for various substances.</caption>
          <thead className="bg-slate-700">
            <tr>
              <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-200 sm:pl-6">Substance</th>
              <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-200">Duration of Use</th>
              <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-200">Current Use</th>
              <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-200">Current Pattern of Use</th>
              <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-200">Usual Dose</th>
              <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-200">Remarks (features of dependence)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700 bg-slate-800">
            {substanceUseData.substances.map((item, index) => (
              <tr key={item.substance}>
                <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-200 sm:pl-6">{item.substance}</td>
                {Object.keys(item).filter(k => k !== 'substance').map(key => (
                  <td key={key} className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">
                    <input
                      type="text"
                      value={item[key as keyof SubstanceUseType]}
                      onChange={(e) => handleSubstanceChange(index, key as keyof SubstanceUseType, e.target.value)}
                      className="w-full bg-slate-900 border border-slate-600 rounded-md py-1 px-2 text-sm focus:ring-sky-500 focus:border-sky-500"
                      aria-label={`${columnLabels[key]} for ${item.substance}`}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="text-lg font-semibold text-sky-400 mt-8 mb-4">4.2 Injection Use</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <RadioGroup
            legend="Ever used by injection route?"
            name="substanceUse.everInjected"
            value={substanceUseData.everInjected}
            options={['Yes', 'No']}
            onChange={handleInjectionChange}
        />
        {substanceUseData.everInjected === 'Yes' && (
            <>
                <div>
                    <label htmlFor="substanceUse.injectionDuration" className="block text-sm font-medium text-slate-300">Duration of INJECTION USE? (months)</label>
                    <input id="substanceUse.injectionDuration" type="text" name="substanceUse.injectionDuration" value={substanceUseData.injectionDuration} onChange={handleInjectionChange} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-sm"/>
                </div>
                 <RadioGroup
                    legend="Injecting Use in last 3 months?"
                    name="substanceUse.injectingLast3Months"
                    value={substanceUseData.injectingLast3Months}
                    options={['Yes', 'No']}
                    onChange={handleInjectionChange}
                />
                <div>
                    <label htmlFor="substanceUse.injectingFrequencyLastMonth" className="block text-sm font-medium text-slate-300">Frequency of Injecting in last 1 month</label>
                    <select id="substanceUse.injectingFrequencyLastMonth" name="substanceUse.injectingFrequencyLastMonth" value={substanceUseData.injectingFrequencyLastMonth} onChange={handleInjectionChange} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-sm">
                        <option value="Daily">Daily</option>
                        <option value="3-4 times per week">3-4 times per week</option>
                        <option value="1-2 times per week">1-2 times per week</option>
                        <option value="less than once per week">less than once per week</option>
                        <option value="None">None</option>
                    </select>
                </div>
            </>
        )}
      </div>
    </Card>
  );
};

export default Section3SubstanceUse;
