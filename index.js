const BASE_URL = "http://localhost:3000/posts";

// Lấy toàn bộ posts (chỉ lấy isDelete=false)
async function getPosts() {
  try {
    const res = await fetch(BASE_URL);
    const data = await res.json();
    console.log("Danh sách posts:", data.filter(p => !p.isDelete));
  } catch (err) {
    console.error("Lỗi getPosts:", err);
  }
}

// Thêm post mới (ID sẽ tự tăng)
async function addPost(title, views) {
  try {
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, views, isDelete: false })
    });
    const data = await res.json();
    console.log("Đã thêm:", data);
  } catch (err) {
    console.error("Lỗi addPost:", err);
  }
}

// Xoá mềm (thay vì DELETE)
async function softDeletePost(id) {
  try {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isDelete: true })
    });
    const data = await res.json();
    console.log("Đã xoá mềm:", data);
  } catch (err) {
    console.error("Lỗi softDeletePost:", err);
  }
}

// Gọi thử
(async () => {
  await getPosts();
  await addPost("bài viết mới", 300);
  await softDeletePost(1);
  await getPosts();
})();
