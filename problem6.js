/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;

if((startingSalary>0 && startingSalary<=10**6)&&(experience>0 && experience<=50))
{
    for(var i = 1; i<=experience; i++)
    {
    startingSalary = startingSalary + (startingSalary*5)/100;
    }
    console.log(startingSalary.toFixed(2));
}
