/** Problem -01 ( Divide the Asset ) */
var area = 2060;

if((area>0)&&(area<=10**9))
{
    console.log(area/2);
}


/** Problem -02 ( Cycle or Laptop ) */
var money = 9999;

if((money>0)&&(money<=10**9))
{
    if(money>=25000)
    {
        console.log('Laptop');
    }
    else if(money>=10000)
    {
        console.log('Cycle');
    }
    else
    {
        console.log('Chocolate');
    }
}

/** Problem -03 ( Medicine Planner ) */
var lastDay = 6 ;

if((lastDay>3)&&(lastDay<=30))
{
    for(var i = 1; i<=lastDay; i++)
    {
        if(i%3 === 0)
        {
            console.log(i,'- medicine');
        }
        else
        {
            console.log(i,'- rest');
        }
    }
}

/** Problem 04 - (Delete / Store) */
var fileName= "slipdf.txt";

if((fileName.startsWith('#'))||(fileName.endsWith('.pdf'))||(fileName.endsWith('.docx')))
{
    console.log('Store');
}
else
{
    console.log('Delete');
}


/** Problem 05 - ( PH Email Generator )  */
var student= { name: "mewo" , roll: 96 ,department: "cse"  }

console.log(student.name + student.roll+'.'+student.department+'@ph.ac.bd');


/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;

if((startingSalary>0 && startingSalary<=10**6)&&(experience>0 && experience<=50))
{
    for(var n = 1; n<=experience; n++)
    {
    startingSalary = startingSalary + (startingSalary*5)/100;
    }
    console.log(startingSalary.toFixed(2));
}