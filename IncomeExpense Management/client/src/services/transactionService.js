import axios from 'axios';

const API = 'http://localhost:8080/api/trans';
const token = localStorage.getItem('token');

export const addTransation = (data) => {
    return axios.post(`${API}`,data, {
        headers: { Authorization: token }
    });
}


export const getTransations = () => {
    return axios.get(`${API}`, {
        headers: { Authorization: token }
    });
}


export const getTodayTransactions = async () => {
  const today = new Date();

  // start of today
  const startDate = new Date(today.setHours(0, 0, 0, 0));

  // end of today
  const endDate = new Date(today.setHours(23, 59, 59, 999));

  return axios.get(API, {
    params: {
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString()
    },
    headers: {
      Authorization: localStorage.getItem('token')
    }
  });
};