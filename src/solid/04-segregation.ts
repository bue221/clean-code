(()=>{

    // Interfaces segregadas según capacidades específicas
    interface Eatable {
        eat(): void
    }

    interface Flyable {
        fly(): void
    }

    interface Runnable {
        run(): void
    }

    interface Swimmable {
        swim(): void
    }

    // El tucán puede volar, comer y correr
    class Tucan implements Eatable, Flyable, Runnable {

        public fly() {
            console.log('Tucan flying');
        }

        public eat() {
            console.log('Tucan eating');
        }

        public run() {
            console.log('Tucan running');
        }

    }

    // El colibrí puede volar, comer y correr
    class HumminBird implements Eatable, Flyable, Runnable {

        public fly() {
            console.log('HummingBird flying');
        }

        public eat() {
            console.log('HummingBird eating');
        }

        public run() {
            console.log('HummingBird running');
        }

    }

    // El avestruz NO vuela, pero corre muy rápido y come
    class Ostrich implements Eatable, Runnable {

        public eat() {
            console.log('Ostrich eating');
        }

        public run() {
            console.log('Ostrich running very fast');
        }

    }

    // El pingüino NO vuela, pero nada, come y puede correr
    class Penguin implements Eatable, Swimmable, Runnable {

        public eat() {
            console.log('Penguin eating fish');
        }

        public swim() {
            console.log('Penguin swimming');
        }

        public run() {
            console.log('Penguin running');
        }

    }

})