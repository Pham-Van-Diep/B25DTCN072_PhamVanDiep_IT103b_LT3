let staffs = JSON.parse(localStorage.getItem("staff-data")) || [];
let editId = null;

const tableBody = document.getElementById("tableBody");
const inputName = document.getElementById("inputName");
const inputDob = document.getElementById("inputDob");
const inputEmail = document.getElementById("inputEmail");
const inputAddress = document.getElementById("inputAddress");
const emptyState = document.querySelector(".empty-state");
const btnSubmit = document.getElementById("btnSubmit");
const formTitle = document.getElementById("formTitle");

const saveAndRender = () => {
  localStorage.setItem("staff-data", JSON.stringify(staffs));
  render();
};

const resetForm = () => {
  inputName.value = "";
  inputDob.value = "";
  inputEmail.value = "";
  inputAddress.value = "";
  editId = null;
  btnSubmit.innerText = "Thêm nhân viên";
  if (formTitle) formTitle.innerText = "Thêm mới nhân viên";
};

const validate = (name, dob, email) => {
  if (!name || !dob || !email || !inputAddress.value.trim()) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Vui lòng điền đầy đủ thông tin!",
      footer: '<a href="#">Why do I have this issue?</a>',
    });
    return false;
  }

  return true;
};

const handleSubmit = () => {
  const name = inputName.value.trim();
  const dob = inputDob.value.trim();
  const email = inputEmail.value.trim();
  const address = inputAddress.value.trim();

  if (!validate(name, dob, email)) return;

  if (editId === null) {
    const newStaff = {
      id: staffs.length + 1,
      name,
      dob,
      email,
      address,
    };
    staffs.push(newStaff);
    Swal.fire({
      title: "Thêm nhân viên thành công!",
      icon: "success",
      draggable: true,
    });
  } else {
    const index = staffs.findIndex((s) => s.id === editId);
    staffs[index] = { ...staffs[index], name, dob, email, address };
    Swal.fire({
      title: "Cập nhật nhân viên thành công!",
      icon: "success",
      draggable: true,
    });
  }

  saveAndRender();
  resetForm();
};

btnSubmit.addEventListener("click", handleSubmit);

const deleteStaff = (id, name) => {
  if (confirm(`Bạn có chắc muốn xóa nhân viên [${name}] không?`)) {
    staffs = staffs.filter((s) => s.id !== id);
    saveAndRender();
    Swal.fire({
      title: "Xóa nhân viên thành công!",
      icon: "success",
      draggable: true,
    });
  }
};

const editStaff = (id) => {
  const staff = staffs.find((s) => s.id === id);
  if (staff) {
    inputName.value = staff.name;
    inputDob.value = staff.dob;
    inputEmail.value = staff.email;
    inputAddress.value = staff.address;

    editId = id;
    btnSubmit.innerText = "Lưu thay đổi";
    if (formTitle) {
      formTitle.innerText = "Cập nhật nhân viên";
    }
  }
};

const render = () => {
  tableBody.innerHTML = "";
  if (staffs.length === 0) {
    emptyState.style.display = "block";
  } else {
    emptyState.style.display = "none";
    staffs.forEach((staff, index) => {
      const newList = `
        <td>${index + 1}</td> 
        <td class="td-name">${staff.name}</td>
        <td>${staff.dob}</td>
        <td class="td-email">${staff.email}</td>
        <td>${staff.address}</td>
        <td>
          <div class="td-actions">
            <button class="btn btn-sm btn-edit" onclick="editStaff(${staff.id})">✏ Sửa</button>
            <button class="btn btn-sm btn-delete" onclick="deleteStaff(${staff.id}, '${staff.name}')">✕ Xóa</button>
          </div>
        </td>
      `;
      tableBody.innerHTML += newList;
    });
  }
};

render();
