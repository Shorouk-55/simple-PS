//~ Q1
// var x = +window.prompt('Enter Number ');
// console.log(x);

//~ Q2
/*var x = +window.prompt('Enter Number ');
if(x % 3 == 0 && x % 4 == 0){
    console.log('Yes')
}
else{
    console.log('No')
}*/

//~ Q3
/*var x = +window.prompt('Enter Number ');
var z = +window.prompt('Enter Number ');
if(x > z){
    console.log(x)
}
else if(z > x){
    console.log(z)
}
else if(z == x){
    console.log('thay are equal')
}
else{
    console.log('invalid')
}*/

//~ Q4
/*var x = +window.prompt('Enter Number ');
if(x>0){
    console.log('Positive')
}
else if(x<0){
    console.log('Negative')
}
else{
    console.log('invalid')
}*/

//~ Q5
/*var x = +window.prompt("Enter Number ");
var z = +window.prompt("Enter Number ");
var y = +window.prompt("Enter Number ");
var maxv = x;
if (z > maxv && z > y) {
    maxv = z
} else if (y > maxv) {
    maxv = y
}
console.log("max Number = " + maxv);
var minv = z;
if (x < minv && x<y) {
    minv = x;
} else if (y < minv) {
    minv = y;
}
console.log("min Number = " + minv);*/

//~ Q6
/*var x = +window.prompt("Enter Number ");
if(x % 2 == 0){
    console.log('Even')
}
else if(x % 2 != 0){
    console.log('Odd')
}
else{
    console.log('Invalid')
}*/

//~ Q7
//Doesn't Exist

//~ Q8
/*var x = window.prompt("Enter Letter ");
if(x == 'a'|| x == 'e' || x == 'i' || x == 'o' ||x == 'u'||x == 'A'||x == 'E'||x == 'I'||x == 'O'||x == 'U'){
    console.log('vowel')
}
else{
    console.log('Consonant')
}*/

//~ Q9
/*var x = window.prompt("Enter Number");
for(var i=1; i<=x ; i++){
    console.log(i);
}*/

//~ Q10
/*var x = window.prompt("Enter Number");
for(var i=2; i<=12 ; i++){
    console.log(x + ' * ' + i + ' = ' + x*i);
}*/

//~ Q11
/*var x = window.prompt("Enter Number");
for(var i=2; i<=x ; i++){
    if(i%2==0){
        console.log(i);
    }
}*/

//~ Q12
/*var x = window.prompt("Enter Base Number");
var z = window.prompt("Enter power Number");
console.log(x**z);*/

//~ Q12 (Second Question)
/*var x = +window.prompt("Enter your Mark 1");
var z = +window.prompt("Enter your Mark 2");
var c = +window.prompt("Enter your Mark 3");
var v = +window.prompt("Enter your Mark 4");
var b = +window.prompt("Enter your Mark 5");
var sum= x+z+c+v+b; //!   95 + 76 + 58 + 90 + 89 = 408 NOT 435
console.log('Totle Marks = ' + sum);
console.log('Average Marks = ' + sum/5);
console.log('Percentage Marks = ' + (sum/(100*5)*100));*/

//~ Q13

/*var x = +window.prompt("Enter Month Number");
if(x==1||x==3||x==5||x==7||x==8||x==10||x==12){
    console.log('Days In Month : 31')
}
else if(x==4||x==6||x== 9||x==11){
    console.log('Days In Month : 30')
}
else if(x==2){
    console.log('Days In Month : 28'  )
}
else{
    console.log('Invalid')
}*/

//~ Q14
/*var x = +window.prompt("Enter Your Mark in Physics");
var z = +window.prompt("Enter Your Mark in Chemistry");
var c = +window.prompt("Enter Your Mark in Biology");
var v = +window.prompt("Enter Your Mark in Mathematics");
var b = +window.prompt("Enter Your Mark in Computer");
var Percentage = ((x+z+c+v+b)/500)*100;
if(Percentage>=90 && Percentage<=100){
    console.log('Your Grad is A ' )
}
else if(Percentage>=80 && Percentage<90){
    console.log('Your Grad is B' )
}
if(Percentage>=70 && Percentage<80){
    console.log('Your Grad is C' )
}
if(Percentage>=60 && Percentage<70){
    console.log('Your Grad is D' )
}
if(Percentage>=40 && Percentage<60){
    console.log('Your Grad is E' )
}
if(Percentage<40){
    console.log('Your Grad is F' )
}*/

//&---------SWITCH CASE---------------
//~ Q15
/*var x = +window.prompt("Enter Month Number");
switch (x) {
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
        console.log('Days In Month : 31')
        break;
    case 4:
    case 6:
    case 9:
    case 11:
        console.log('Days In Month : 30')
        break;
    case 2:
        console.log('Days In Month : 28')
        break;
    default:
        console.log('Invalid')
        break;
}*/

//~ Q16
/*var x = window.prompt("Enter Month Number");
switch (x) {
    case 'a':
    case 'e':
    case 'i':
    case 'o':
    case 'u':
    case 'A':
    case 'E':
    case 'I':
    case 'U':
    case 'O':
        console.log('It Is a Vowel')
        break;

    default:
        console.log('It Is a Consonant')
        break;
}*/

//~ Q17
/*var x = +window.prompt("Enter Number");
var z = +window.prompt("Enter Number");
switch (true) {
    case x>z:
        console.log(x + ' Is The maximum Number');
        break;
    case x<z:
        console.log(z + ' Is The maximum Number');
        break;
    default:
        console.log('invalid');
        break;
}*/

//~ Q18
/*var z = +window.prompt("Enter Number");
switch (true) {
    case z%2==0:
        console.log('Even');
        break;
    case z%2!=0:
        console.log('Odd');
        break;
    default:
        console.log('invalid');
        break;
}*/

//~ Q19
/*var z = +window.prompt("Enter Number");
switch (true) {
    case z>0:
        console.log('Positive');
        break;
    case z<0:
        console.log('negative');
        break;
    case z==0:
        console.log('Zero');
        break;
    default:
        console.log('invalid');
        break;
}*/

//~ Q20
/*var x = +window.prompt(" Enter your Number");
var y = +window.prompt(" Enter your Number");
var z = window.prompt(" Select One : + , - , * , % , **");
switch (z) {
    case '+':
        console.log(x+y);
        break;
    case '-':
        console.log(x-y);
        break;
    case '*':
        console.log(x*y);
        break;
    case '%':
        console.log(x%y);
        break;
    case '**':
        console.log(x**y);
        break;
    default:
        console.log('invalid Operator');
        break;
}*/
