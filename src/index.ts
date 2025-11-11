// 111111111111111111111111111111111111111111111111
// class Animal {
//   name: string;
//   species: string;

//   constructor(name: string, species: string) {
//     this.name = name;
//     this.species = species;
//   }

//   sound(): void {
//     console.log("The animal makes a sound");
//   }
// }


// class Dog extends Animal {
//   breed: string;

//   constructor(name: string, species: string, breed: string) {
//     super(name, species); 
//     this.breed = breed;
//   }

//   sound(): void {
//     console.log("The dog barks");
//   }
// }


// const createAnimal = new Animal("Unknown", "Mammal");
// createAnimal.sound(); 

// const myDog = new Dog("Chip", "Dog", "DOG");
// myDog.sound(); 


// 222222222222222222222222222222222222222222222

class Library {

  static totalBooks: number = 0;

  name:string
  
  constructor(name: string ) {
    this.name = name;
  
  }

  addBook(): void {
    Library.totalBooks++;
  }
  get totalBooks ():number{
    return Library.totalBooks
  }
}

const book1 = new Library("newOne")
book1.addBook()
console.log(Library.totalBooks)

// 333333333333333333333333333333333333333333


// class Vehicle {

//   make: string;
//   model: string;
  

//   constructor(make: string, model:string) {
//     this.make = make;
//     this.model = model;
  
//   }

// }

// class Motorcycle extends Vehicle {

//   type: string;

//   constructor(make:string, model:string, type:string){

//     super(make, model);
//     this.type = type
//   }
// }

// const moto = new Motorcycle("Yamaha", "MT-07", "sport");
// console.log(moto);