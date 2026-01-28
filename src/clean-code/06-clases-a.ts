(() => {
  type Gender = "M" | "F";

  class Person {
    constructor(
      public name: string,
      public gender: Gender,
      public birthdate: Date
    ) {}
  }

  //   const john = new Person("John Doe", "M", new Date("1990-01-01"));
  //   console.log({ john });
  class User extends Person {
    constructor(
      public email: string,
      public role: string,
      private lastAccess: Date,
      name: string,
      gender: Gender,
      birthdate: Date
    ) {
      super(name, gender, birthdate);
    }
    checkCredentials() {
      return this.lastAccess > new Date(Date.now() - 1000 * 60 * 60 * 24 * 30);
    }
  }
})();
