const { response } = require("express");

const fetchData = new Promise((resolve, reject) =>{
    const success = true;

    if(success){
        resolve("Data fetched Successfully");
        console.log("data fetched")
    }else {
        reject("No data found");
        console.log("data is not fetched");
    }
});

fetchData
    .then((message) =>{
        console.log(message);

    })
    .catch((err)=>{
    console.log(err);
})

Promise.resolve(10)
    .then((x) => x + 10)
    .then((x) => x+5)
    .then(console.log);

const sample = async ()=> {
    console.log("sample started");

    const a = await fetch("https://jsonplaceholder.typicode.com/posts/1").then(        
        (response) => response.json,
    )
    
    const b = await fetch("https://jsonplaceholder.typicode.com/posts/1").then(
        (response) => response.json,
    )
    
    const res1 = await a;
    console.log("sample result ", res1);
    const res2 =await b;
    console.log("sample result2", res2);
    console.log("sample end");
};


const url = "https://www.flipkart.com/search?q=s24+ultra+mobile&sid=tyy%2C4io&as=on&as-show=on&otracker=AS_QueryStore_OrganicAutoSuggest_2_4_na_na_ps&otracker1=AS_QueryStore_OrganicAutoSuggest_2_4_na_na_ps&as-pos=2&as-type=RECENT&suggestionId=s24+ultra+mobile%7CMobiles&requestId=7d0df2a9-295e-401f-b7f3-b25ef75dad59&as-searchtext=s24+&p%5B%5D=facets.ram%255B%255D%3D8%2BGB%2Band%2BAbove";