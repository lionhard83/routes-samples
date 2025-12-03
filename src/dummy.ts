const stamp = (x: string) => {
  console.log(x); // "ciao"
};

const appGet = (callback: Function) => {
  callback("request", "response", "nextFunction"); // stamp("ciao");
};

appGet((req: string, res: string, next: string) => {
    
});
