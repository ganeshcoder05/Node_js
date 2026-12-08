import EventEmitter from "events";

//Queue Class
 class TaskQueue extends EventEmitter {
    constructor() {
        super();
        this.queue = [];
        this.processing= false;
    }
//add a task in the queue
    addTask(taskName,data) {
        this.queue.push({ taskName, data });
        console.log(`Task added: ${taskName}`);
        this.processNext();
    }


    //process the next task in the queue
    async processNext() {
        if (this.processing || this.queue.length === 0) {
            return;
        }

       //process the next task in the queue
       this.processing = true;
        const { taskName, data } = this.queue.shift();
        console.log(`Processing Task: ${taskName}`);

        try {
            this.emit(taskName, data);
            console.log(`Task completed: ${taskName}`);
        } catch (error) {
            console.error(`Error processing task ${taskName}:`, error);
        } finally {
            this.processing = false;
            this.processNext();
        }
}


 }