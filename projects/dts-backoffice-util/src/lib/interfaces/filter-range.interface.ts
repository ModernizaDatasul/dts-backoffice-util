export interface IFilterRangeCharacter {
  iniInitial: string;
  iniFinal: string;
  valInitial: string;
  valFinal: string;
}

export interface IFilterRangeNumber {
  iniInitial: number;
  iniFinal: number;
  valInitial: number;
  valFinal: number;
}

export interface IFilterRangeDate {
  iniInitial: Date | null;
  iniFinal: Date | null;
  valInitial: Date | null;
  valFinal: Date | null;
}
