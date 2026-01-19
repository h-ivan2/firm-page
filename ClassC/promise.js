const promise= new Promise((resolve,reject)=>{
    if(success){
        resolve(value);
    }else{
        reject(error);
    }
});

promise
 .then(result =>{
    console.log(result)
 })
 .catch(error =>{
    console.error(error);
 });