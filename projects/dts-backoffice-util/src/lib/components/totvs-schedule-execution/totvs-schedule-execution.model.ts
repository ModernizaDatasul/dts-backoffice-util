export interface IScheduleParameters {
    executionType: number;
    execAppointDate: Date;
    execAppointHour: string;
    executionServer: string;
    repeatExecution: boolean;
    repeatType: number;
    frequency: string;
    frequencyValue: number;
    frequencyType: string;
    execAppointHourInit: string;
    execAppointHourFinal: string;
    selectWeeklys: [];
    dayOfMonth: number;
    listExecutionID: string[];
}

export class ScheduleParameters implements IScheduleParameters {
    executionType = 0;
    execAppointDate = new Date();
    execAppointHour = '';
    executionServer = '';
    repeatExecution = false;
    repeatType = 0;
    frequency = '';
    frequencyValue = 0;
    frequencyType = '';
    execAppointHourInit = '';
    execAppointHourFinal = '';
    selectWeeklys: [] = [];
    dayOfMonth = 0;
    listExecutionID: string[] = [];
}

export interface IExecutionStatus {
    jobScheduleID: string;
    executionID: string;
    startedDate: Date | null;
    error: string;
    status: string;
}

export class ExecutionStatus implements IExecutionStatus {
    jobScheduleID = '';
    executionID = '';
    startedDate: Date | null = null;
    error = '';
    status = '';
}

export interface IExecutionParameters {
    executionServer: string;
    programName: string;
    externalName: string;
    programEMS5?: boolean;
    programStyle?: number;
    programVersion?: string;
    businessParams: Array<any>;
    paramDigitDef?: Array<any>;
    paramDigitData?: Array<any>;
    paramSelections?: Array<any>;
}

export class ExecutionParameters implements IExecutionParameters {
    executionServer = '';
    programName = '';
    externalName = '';
    programEMS5?: boolean;
    programStyle?: number;
    programVersion? = '';
    businessParams = new Array<any>();
    paramDigitDef?: Array<any>;
    paramDigitData?: Array<any>;
    paramSelections?: Array<any>;
}
