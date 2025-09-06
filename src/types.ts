export interface Schedule {
  [time: string]: string;
}

export interface Provider {
  id: number;
  name: string;
  schedule: Schedule;
}

export interface RosterState {
  providers: Provider[];
  filters: { service: string; type: string; center: string };
  selectedDate: string;
}

export interface RootState {
  roster: RosterState;
}