import React from "react";

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }



  introduce() {
    return `Hello, my name is ${this.name}.`;
  }

  getRole() {
    return "Person";
  }
};

class Student extends Person {
  constructor(name, age, course) {
    super(name, age,course);
    this.course = course;
  }

  introduce() {
    return `Hello, my name is ${this.name} and I'm studying ${this.course}.`;
  }

  getRole() {
    return "Student";
  }
}

class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  introduce() {
    return `Hello, my name is ${this.name} and I teach ${this.subject}.`;
  }

  getRole() {
    return "Teacher";
  }
}



function App() {
  const people = [
    new Person("Vinay Kumar", 30),
    new Student("Prince kumar", 20, "Computer Science"),
    new Teacher("Ms Amandeep kaur", 28, "Full - Stack"),
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-8">
        Person Class Hierarchy
      </h1>

     
      <div className="max-w-3xl mx-auto space-y-6">
        {people.map((person, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-lg border hover:shadow-xl transition"
          >
            <h2 className="text-2xl font-semibold">
              {person.name} ({person.getRole()})
            </h2>

            <p className="text-lg mt-2">Age: {person.age}</p>

            <p className="italic text-gray-600 mt-2">
              {person.introduce()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
