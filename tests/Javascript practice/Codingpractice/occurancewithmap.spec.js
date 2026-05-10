let str="sheetal jaswal";

let map = new Map();
let ch=str.split("");

for(let cha of ch)
{
    if(map.has(cha))
    {
        map.set(cha,map.get(cha)+1);
    }
    else{
          map.set(cha,1);
    }
    
}
console.log(map);

for(let [key,value] of map.entries())
{
    console.log(key+"    "+value);
}