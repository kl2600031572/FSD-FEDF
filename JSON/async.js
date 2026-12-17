function getData(){

   return new Promise((resolve) => {
            setTimeout(() => {
                resolve("students details received")
            },2000);
   });
}

async function display()
{
    console.log("fetchong the data...");

    let result =await getData();
    console.log(result);
    console.log("program completed");
}
display();