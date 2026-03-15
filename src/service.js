import axios from 'axios';

const apiUrl = "http://localhost:5185"

export default {
  getTasks: async () => {
    const result = await axios.get(`${apiUrl}/tasks`)    
    return result.data;
  },

  addTask: async(name)=>{
    const result = await axios.post(`${apiUrl}/addTask`,{
      name: name,
      IsComplete:false
    })    
    return result.data;
  },

  setCompleted: async(id, isComplete)=>{
    const result=await axios.post(`${apiUrl}/tasks/${id}`,{
      id:id,
      isComplete:isComplete
    })
    return {};
  },

  deleteTask:async(id)=>{
    await axios.delete(`${apiUrl}/tasks/${id}`)
  }
};
