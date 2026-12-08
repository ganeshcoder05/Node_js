import EventEmitter from "events";

class NotificationSystem extends EventEmitter {}

const notificationSystem = new NotificationSystem();

notificationSystem.on("email", (user,message) => {
    console.log(`Sending email to ${user}: ${message}`);
});

notificationSystem.on("sms", (user,message) => {
    console.log(`Sending SMS to ${user}: ${message}`);
});

notificationSystem.on("push", (user,message) => {
    console.log(`Sending push notification to ${user}: ${message}`);
});

const sentNotification =()=>{
    notificationSystem.emit("email","vermaganesh64@gmail.com","Your order has been shipped!");
    notificationSystem.emit("sms","your OTP is 123456");
    notificationSystem.emit("push","You have a new message!");
}

sentNotification();