
export interface SubstanceUse {
    substance: string;
    duration: string;
    currentUse: string;
    pattern: string;
    dose: string;
    remarks: string;
}

export interface AbstinenceAttempt {
    year: string;
    duration: string;
    helpType: string;
    relapseReason: string;
}

export interface FormData {
    intro: {
        interviewerName: string;
        interviewDate: string;
        referralSource: string;
        referralSourceOther: string;
        accompaniedBy: string;
        clientRegNo: string;
        dateOfReg: string;
    };
    personal: {
        clientId: string;
        name: string;
        guardianName: string;
        age: string;
        sex: string;
        address: string;
        phone: string;
        altPhone: string;
        maritalStatus: string;
        education: string;
        employmentStatus: string;
        occupation: string;
        occupationHistory: string;
        residence: string;
        religion: string;
        religionOther: string;
        livingArrangement: string;
    };
    substanceUse: {
        substances: SubstanceUse[];
        everInjected: string;
        injectionDuration: string;
        injectingLast3Months: string;
        injectingFrequencyLastMonth: string;
    };
    sexualHistory: {
        sexuallyActive: string;
        ageAtDebut: string;
        paidSex: string;
        sexForMoney: string;
        condomUseRegular: string;
        condomUseIrregular: string;
        condomUseFSW: string;
        condomUsePaying: string;
        condomUseSameSex: string;
    };
    health: {
        hivTest: string;
        hivAware: string;
        lastHivTest: string;
        hbvTest: string;
        hcvTest: string;
        hivStatus: string;
        registeredART: string;
        onART: string;
    };
    complications: {
        psychological: boolean;
        psychologicalDetails: string;
        marital: boolean;
        maritalDetails: string;
        familial: boolean;
        familialDetails: string;
        occupational: boolean;
        occupationalDetails: string;
        financialDetails: string;
        legalDetails: string;
    };
    psychosocial: {
        familySupport: string;
        spouseSupport: string;
        friendsSupport: string;
        financialSource: string;
    };
    motivation: {
        everAttemptedAbstinence: string;
        attempts: AbstinenceAttempt[];
        reasonsToAbstain: string;
        motivationGrade: string;
    };
    notes: {
        drugUseIssues: string;
        psychosocialIssues: string;
        occupationalIssues: string;
        barriersToRecovery: string;
        rehabPlan: string;
    };
}