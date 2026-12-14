import express from "express";

//Tạo app
const app = express();

app.listen(5001, () => {
  console.log(`server bắt đầu trên cổng 5001`);
});

app.get("/api/tasks", (request, response) => {
  response.status(200).json({ message: "Bạn có 17 việc cần làm!" });
});

app.post("/api/tasks", (request, response) => {
  response.status(201).json({ message: "Việc đã được tạo thành công!" });
});

app.put("/api/tasks/:id", (request, response) => {
  const { id } = request.params;
  response
    .status(200)
    .json({ message: `Việc có id ${id} đã được cập nhật thành công!` });
});

app.delete("/api/tasks/:id", (request, response) => {
  const { id } = request.params;
  response
    .status(200)
    .json({ message: `Việc có id ${id} đã được xóa thành công!` });
});
