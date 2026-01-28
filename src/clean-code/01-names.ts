// Este es un ejemplo de codigo que no cumple con los principios de clean code
// (() => {
//   // Ejemplo
//   // Archivos a evaluar - files to evaluate
//   const fs = [
//     { id: 1, f: false },
//     { id: 2, f: false },
//     { id: 3, f: true },
//     { id: 4, f: false },
//     { id: 5, f: false },
//     { id: 7, f: true },
//   ];

//   // Archivos marcados para borrar - files to delete
//   const arhivos = fs.map((f) => f.f);

//   class AbstractUser {}
//   class UserMixin {}
//   class UserImplementation {}
//   interface IUser {}

//   // Mejor
//   class User {}
//   interface User {}

//   // Todo: Tarea

//   // día de hoy - today
//   const ddmmyyyy = new Date();

//   // días transcurridos - elapsed time in days
//   const d: number = 23;

//   // número de archivos en un directorio - number of files in directory
//   const dir = 33;

//   // primer nombre - first name
//   const nombre = "Fernando";

//   // primer apellido - last name
//   const apellido = "Herrera";

//   // días desde la última modificación - days since modification
//   const dsm = 12;

//   // cantidad máxima de clases por estudiante - max classes per student
//   const max = 6;
// })();

(() => {
  const filesToEvaluate = [
    { id: 1, deleted: false },
    { id: 2, deleted: false },
    { id: 3, deleted: true },
    { id: 4, deleted: false },
    { id: 5, deleted: false },
    { id: 7, deleted: true },
  ];

  const filesToDelete = filesToEvaluate.map((file) => file.deleted);

  class AbstractUser {
    constructor(public email: string, public role: string) {}
  }

  const today = new Date();

  const elapsedTimeInDays: number = 23;

  const numberOfFilesInDirectory: number = 33;

  const firstName: string = "Fernando";

  const lastName: string = "Herrera";

  const daysSinceModification: number = 12;

  const maxClassesPerStudent: number = 6;
})();
