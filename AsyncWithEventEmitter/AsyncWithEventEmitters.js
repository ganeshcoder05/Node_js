import {EventEmitter} from 'events';

const myEmitter = new EventEmitter();

myEmitter.on('fetchData', async (url) => {
  console.log(`fetching data from : ${url}`);

  try {
    const response = await fetch(url);
    const data = await response.json();
    console.log('Data Fetched successfully:', data);

  } catch (error) {
    console.error('Error Fetching data:', error);
  } 
});

myEmitter.emit('fetchData', 'https://jsonplaceholder.typicode.com/todos/4');