import { createSlice } from "@reduxjs/toolkit";

const studentSlice = createSlice({
    name: 'student',
    initialState: {
        teacher_name: null,
        teacher_subject: null,
        student_name:null,
        student_class:null,
        date:null,
        slot:null,
    },
    reducers: {
        addSubmitDetails: (state,action) => {
            const {teacher_name,teacher_subject,student_name,student_class,date,slot} = action.payload;
            state.teacher_name = teacher_name;
            state.teacher_subject = teacher_subject;
            state.student_name = student_name;
            state.student_class = student_class;
            state.date = date;
            state.slot = slot;
        }
    }
});

export const {addSubmitDetails} = studentSlice.actions;
export default studentSlice.reducer;