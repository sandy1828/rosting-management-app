import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Schedule {
  [time: string]: string;
}

interface Provider {
  id: number;
  name: string;
  image: string;
  provider_usertype: string;
  is_inhouse: boolean;
  clinic_details: {
    id: number;
    name: string;
  };
  schedule: Schedule;
}

interface RosterState {
  providers: Provider[];
  filters: { service: string; type: string; center: string };
  selectedDate: string;
}

const initialState: RosterState = {
  providers: [
    {
      id: 101,
      name: 'Dr. Aarushi Sharma',
      image: 'https://randomuser.me/api/portraits/women/1.jpg',
      provider_usertype: 'therapist',
      is_inhouse: true,
      clinic_details: { id: 1, name: 'Bandra Clinic' },
      schedule: {
        '08:00': 'online',
        '08:15': 'online',
        '08:30': 'online_booked',
        '09:00': 'offline',
        '09:15': 'offline_booked',
        '10:00': 'both',
        '10:15': 'both',
        '11:00': 'blocked'
      }
    },
    {
      id: 102,
      name: 'Anjana Thattil',
      image: 'https://randomuser.me/api/portraits/women/2.jpg',
      provider_usertype: 'psychiatrist',
      is_inhouse: false,
      clinic_details: { id: 2, name: 'Andheri Clinic' },
      schedule: {
        '10:00': 'online',
        '10:15': 'online',
        '10:30': 'online_booked',
        '11:00': 'offline',
        '11:15': 'offline_booked',
        '12:00': 'both_blocked'
      }
    },
    {
      id: 103,
      name: 'Dr. Amiya Banerjee',
      image: 'https://randomuser.me/api/portraits/men/3.jpg',
      provider_usertype: 'psychiatrist',
      is_inhouse: true,
      clinic_details: { id: 3, name: 'Juhu Clinic' },
      schedule: {
        '14:00': 'online',
        '14:15': 'online',
        '14:30': 'online_booked',
        '15:00': 'offline',
        '15:15': 'offline_booked',
        '16:00': 'both',
        '17:00': 'blocked'
      }
    }
  ],
  filters: { service: '', type: '', center: '' },
  selectedDate: '21 Sep 2024',
};

const rosterSlice = createSlice({
  name: 'roster',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<{ service: string; type: string; center: string }>) => {
      state.filters = action.payload;
    },
    setSelectedDate: (state, action: PayloadAction<string>) => {
      state.selectedDate = action.payload;
    },
  },
});

export const { setFilters, setSelectedDate } = rosterSlice.actions;
export default rosterSlice.reducer;