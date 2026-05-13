class Animal {
  // name: string;
  // species: string;
  // sound: string;
  constructor(
    public name: string,
    public species: string,
    public sound: string,
  ) {
    ((this.name = name), (this.species = species), (this.sound = sound));
  }
  makeSound() {
    console.log(`${this.name} is making sound`);
  }
}

const dog = new Animal("pinky", "dog", "ghew");

dog.makeSound();
