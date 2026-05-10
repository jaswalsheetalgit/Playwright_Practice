const str="sheetal jaswal";
let vowel=0;
let cons=0;

for(let i=0;i<str.length;i++)
{
    if(str.charAt(i)=='a' ||str.charAt(i)=='e' ||str.charAt(i)=='i' ||str.charAt(i)=='o' ||str.charAt(i)=='u')
    {
        vowel++;
    }
    else
    {
        if(str.charAt(i)>='a' && str.charAt(i)<='z')
        {
            cons++;
        }
    }
}
console.log(vowel);
console.log(cons);
