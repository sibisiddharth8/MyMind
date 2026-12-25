import apiClient from './apiClient';

interface SettingsData {
  maintenance: boolean;
  maintenanceMessage?: string;
  maintenanceEndTime?: string | null;
  appName?: string;
  ownerName?: string;
}

interface ApiResponse {
  success?: boolean;
  message?: string;
  data: SettingsData;
}

export const getSettingsData = async (): Promise<ApiResponse> => {
  const { data } = await apiClient.get('/config/public');
  return data;
};
