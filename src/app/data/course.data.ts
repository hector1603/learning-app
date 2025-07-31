import { Course } from "../models/course";

export const courseData:Course = {
    id: 100,
    name: "Introduction to Programming",
    students: [
        {
            id: 1,
            identification: 123,
            name: "John",
            surname: "Doe"
        },
        {
            id: 2,
            identification: 456,
            name: "Jane",
            surname: "Doe"
        },
        {
            id: 3,
            identification: 789,
            name: "Bob",
            surname: "Smith"
        },
        {
            id: 4,
            identification: 101,
            name: "Alice",
            surname: "Johnson"
        }
    ]
}