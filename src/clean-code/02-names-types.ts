const temperaturesCelsius = [33.6, 12.34];

const serverIp = "123.123.123.123";
const users = [
  { id: 1, email: "fernando@google.com" },
  { id: 2, email: "juan@google.com" },
  { id: 3, email: "melissa@google.com" },
];

const emailsOfUsers = users.map((u) => u.email);

const isJumping = false;
const isRunning = true;
const hasItems = true;
const isLoading = false;

const initialTime = new Date().getTime();
//....
// 3 doritos después
//...
const endTime = new Date().getTime() - initialTime;

// Funciones
function getBook() {
  throw new Error("Function not implemented.");
}

function getBooksUrl(u: string) {
  throw new Error("Function not implemented.");
}

function getAreaOfSquare(s: number) {
  throw new Error("Function not implemented.");
}

function printWorkIfJobIsActive() {
  throw new Error("Function not implemented.");
}
