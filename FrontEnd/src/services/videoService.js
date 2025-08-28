import api from './api';

export const getVideos = async (params) => {
  const response = await api.get('/videos', { params });
  return response.data;
};

export const getVideo = async (videoId) => {
  const response = await api.get(`/videos/${videoId}`);
  return response.data;
};

export const createVideo = async (videoData) => {
  const response = await api.post('/videos', videoData);
  return response.data;
};

export const updateVideo = async (videoId, videoData) => {
  const response = await api.put(`/videos/${videoId}`, videoData);
  return response.data;
};

export const deleteVideo = async (videoId) => {
  const response = await api.delete(`/videos/${videoId}`);
  return response.data;
};
