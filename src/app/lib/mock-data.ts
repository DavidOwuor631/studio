export const mockWeatherData = {
  current: {
    temp: 22,
    condition: 'Heavy Rain',
    rainfall: '15mm/hr',
    wind: '12 km/h',
    humidity: '85%',
  },
  forecast: [
    { day: 'Mon', temp: 21, condition: 'Rain', rainChance: 90 },
    { day: 'Tue', temp: 19, condition: 'Storm', rainChance: 95 },
    { day: 'Wed', temp: 23, condition: 'Cloudy', rainChance: 30 },
    { day: 'Thu', temp: 25, condition: 'Sunny', rainChance: 10 },
  ],
};

export const mockRiskZones = [
  { id: 1, name: 'Downtown Riverside', risk: 'High', coordinates: { x: 45, y: 30 }, population: 15000 },
  { id: 2, name: 'North Highlands', risk: 'Low', coordinates: { x: 20, y: 15 }, population: 8000 },
  { id: 3, name: 'Industrial East', risk: 'Medium', coordinates: { x: 75, y: 55 }, population: 3000 },
  { id: 4, name: 'South Meadows', risk: 'High', coordinates: { x: 60, y: 80 }, population: 12000 },
];

export const mockAlerts = [
  {
    id: 'a1',
    type: 'Critical',
    title: 'Flash Flood Warning',
    location: 'Downtown Riverside',
    time: '10 mins ago',
    description: 'Immediate threat of flash flooding. Move to higher ground immediately.',
  },
  {
    id: 'a2',
    type: 'Warning',
    title: 'Rising Water Levels',
    location: 'South Meadows',
    time: '2 hours ago',
    description: 'River levels are rising steadily. Stay prepared for potential evacuation.',
  },
];

export const rainfallHistory = [
  { date: '2024-05-01', level: 5 },
  { date: '2024-05-02', level: 12 },
  { date: '2024-05-03', level: 8 },
  { date: '2024-05-04', level: 25 },
  { date: '2024-05-05', level: 40 },
  { date: '2024-05-06', level: 15 },
  { date: '2024-05-07', level: 30 },
];