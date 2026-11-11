import express from "express";

//Tạo app
const app = express();

app.listen(5001, () => {
  console.log(`server bắt đầu trên cổng 5001`);
});
