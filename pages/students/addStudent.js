import { addData, getData, updateData } from "../../firebase/firebaseMethod.js";
let inputEmail = document.querySelector(".addEmail");
let inputPW = document.querySelector(".addPassword");
let inputGender = document.querySelector("#cleGender");
let inputDate = document.querySelector(".addDate");
let inputSdt = document.querySelector(".addSdt");
let inputFullname = document.querySelector(".addFullname");

let btnAddTecher = document.querySelector(".btn.btn-primary");
console.log(btnAddTecher);

let selectClass;

document.addEventListener("DOMContentLoaded", async function () {
  selectClass = document.getElementById("selectClass");
  let dataClasses = await getData("classes");
  selectClass.innerHTML = ""; // Xóa tất cả option cũ (nếu có)

  // Tùy chọn placeholder
  const defaultOption = document.createElement("option");
  defaultOption.text = "-- Chọn lớp --";
  defaultOption.value = "";
  selectClass.appendChild(defaultOption);

  dataClasses.forEach((item) => {
    const option = document.createElement("option");
    option.value = item.classCode;
    option.text = item.classCode;
    selectClass.appendChild(option);
  });
});

const updateClassDetail = async (classCode, students) => {
  try {
    const classDetail = await getData("classDetail");
    const currentClassDetail = classDetail.find(
      (x) => x.classCode == classCode
    );
    const updatedStudents = [
      ...(currentClassDetail.students || []),
      ...students,
    ];
    await updateData("classDetail", currentClassDetail.id, {
      ...currentClassDetail,
      students: updatedStudents,
    });
  } catch (error) {
    console.error("Cập nhật lớp học thất bại:", error);
  }
};

btnAddTecher.addEventListener("click", async function addTeacher() {
  const classCode = selectClass.value;
  if (!classCode) {
    alert("Vui lòng chọn lớp học");
    return;
  }

  let arrUser = await getData("users");
  console.log(arrUser);

  if (
    inputDate.value == "" ||
    inputEmail.value == "" ||
    inputFullname == "" ||
    inputPW == "" ||
    inputSdt == ""
  ) {
    alert("Kiểm tra lại dữ liệu");
  } else {
    let newData = {
      dateOfBirth: inputDate.value,
      email: inputEmail.value,
      fullName: inputFullname.value,
      gender: inputGender.value,
      password: inputPW.value,
      phoneNumber: inputSdt.value,
      role: "student",
      userCode: arrUser.length + 1,
    };
    await addData("users", newData);
    await updateClassDetail(classCode, [
      {
        studentCode: newData.userCode,
        studentName: newData.fullName,
      },
    ]);
    alert("Thêm học viên thành công");
  }
});
