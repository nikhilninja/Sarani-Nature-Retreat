
import { FormData } from './types';

export const SUBSTANCE_LIST = [
    "Alcohol", "Cannabis", "Synthetic Cannabinoids", "Opioids",
    "Sedatives, hypnotics and anxiolytics", "Cocaine",
    "Stimulants (amphetamines, methamphetamines, etc.)", "Synthetic cathinone",
    "Caffeine", "Hallucinogens", "Nicotine", "Volatile Inhalants",
    "MDMA and related drugs", "Dissociative Drugs (ketamine, etc.)",
    "Other Specified Psychoactive Substances"
];

export const tooltips: { [key: string]: string } = {
  // Section 1: Intro
  'intro.interviewerName': "Enter the full name of the counselor or staff member conducting this assessment.",
  'intro.interviewDate': "Select the date when the interview with the client is taking place.",
  'intro.referralSourceOther': "If 'Other' was selected as the referral source, please provide specific details here.",
  'intro.accompaniedBy': "Note down the name and relationship of anyone who has come with the client (e.g., spouse, parent, friend).",
  'intro.clientRegNo': "Enter the unique registration number assigned to this client by the center.",
  'intro.dateOfReg': "The date when the client was formally registered with the center.",

  // Section 2: Personal
  'personal.clientId': "Enter the client's unique identification number for internal records.",
  'personal.name': "Enter the client's full legal name.",
  'personal.guardianName': "Enter the name of the client's father, mother, husband, or legal guardian.",
  'personal.age': "Enter the client's age in completed years.",
  'personal.address': "Enter the client's current residential address.",
  'personal.phone': "Enter the client's primary contact phone number.",
  'personal.altPhone': "Enter an alternative phone number where the client can be reached if the primary one is unavailable.",
  'personal.occupation': "Describe the client's current primary job or profession.",
  'personal.occupationHistory': "Provide a brief summary of the client's past employment history, including types of jobs and duration.",

  // Section 4: Sexual History
  'sexualHistory.ageAtDebut': "Enter the age at which the client first engaged in sexual activity.",
  
  // Section 5: Health Status
  'health.lastHivTest': "How many months have passed since the client's last HIV test?",
  
  // Section 6: Complications
  'complications.psychologicalDetails': "Describe any psychological issues like depression, anxiety, psychosis, etc., that have arisen due to substance use.",
  'complications.maritalDetails': "Describe any conflicts, separation, or divorce issues with the spouse related to substance use.",
  'complications.familialDetails': "Describe any conflicts or issues with parents, children, or other family members due to substance use.",
  'complications.occupationalDetails': "Describe any work-related problems like absenteeism, job loss, or poor performance.",
  'complications.financialDetails': "Detail any financial problems, debts, or illegal activities undertaken to fund substance use.",
  'complications.legalDetails': "Describe any arrests, charges, or legal troubles resulting from substance use (e.g., fights, accidents, possession).",

  // Section 7: Psychosocial
  'psychosocial.familySupport': "Describe the quality of the client's relationships with their family members (e.g., supportive, strained, conflicting).",
  'psychosocial.spouseSupport': "Describe the quality of the client's relationship with their spouse or partner.",
  'psychosocial.friendsSupport': "Describe the client's relationships with friends who do not use drugs. Is this a source of positive support?",
  
  // Section 8: Motivation
  'motivation.reasonsToAbstain': "Ask the client why they want to stop using drugs now. Record their reasons in their own words.",

  // Section 9: Counselor Notes
  'notes.drugUseIssues': "Summarize the primary problems related to the client's drug use pattern, dependence, and physical health.",
  'notes.psychosocialIssues': "Summarize key issues related to the client's mental health, family relationships, and social support system.",
  'notes.occupationalIssues': "Summarize problems related to the client's education, employment, and financial stability.",
  'notes.barriersToRecovery': "Identify potential challenges (e.g., peer pressure, lack of support, co-occurring disorders) and positive factors (e.g., family support, motivation) for the client's recovery.",
  'notes.rehabPlan': "Outline the initial plan for the client's treatment, including counseling, medical support, and other psychosocial interventions."
};

export const initialFormData: FormData = {
    intro: {
        interviewerName: '',
        interviewDate: new Date().toISOString().split('T')[0],
        referralSource: '',
        referralSourceOther: '',
        accompaniedBy: '',
        clientRegNo: '',
        dateOfReg: new Date().toISOString().split('T')[0],
    },
    personal: {
        clientId: '',
        name: '',
        guardianName: '',
        age: '',
        sex: '',
        address: '',
        phone: '',
        altPhone: '',
        maritalStatus: '',
        education: '',
        employmentStatus: '',
        occupation: '',
        occupationHistory: '',
        residence: '',
        religion: '',
        religionOther: '',
        livingArrangement: '',
    },
    substanceUse: {
        substances: SUBSTANCE_LIST.map(name => ({
            substance: name,
            duration: '',
            currentUse: '',
            pattern: '',
            dose: '',
            remarks: '',
        })),
        everInjected: 'No',
        injectionDuration: '',
        injectingLast3Months: 'No',
        injectingFrequencyLastMonth: 'None',
    },
    sexualHistory: {
        sexuallyActive: 'No',
        ageAtDebut: '',
        paidSex: 'No',
        sexForMoney: 'No',
        condomUseRegular: 'No',
        condomUseIrregular: 'No',
        condomUseFSW: 'No',
        condomUsePaying: 'No',
        condomUseSameSex: 'No',
    },
    health: {
        hivTest: 'No',
        hivAware: 'No',
        lastHivTest: '',
        hbvTest: 'No',
        hcvTest: 'No',
        hivStatus: 'Negative',
        registeredART: 'No',
        onART: 'No',
    },
    complications: {
        psychological: false,
        psychologicalDetails: '',
        marital: false,
        maritalDetails: '',
        familial: false,
        familialDetails: '',
        occupational: false,
        occupationalDetails: '',
        financialDetails: '',
        legalDetails: '',
    },
    psychosocial: {
        familySupport: '',
        spouseSupport: '',
        friendsSupport: '',
        financialSource: '',
    },
    motivation: {
        everAttemptedAbstinence: 'No',
        attempts: [],
        reasonsToAbstain: '',
        motivationGrade: '',
    },
    notes: {
        drugUseIssues: '',
        psychosocialIssues: '',
        occupationalIssues: '',
        barriersToRecovery: '',
        rehabPlan: '',
    },
};
