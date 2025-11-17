num1 = float(input("Enter the first number:"))
num2 = float(input("Enter the second number:"))
operator = input("Choose an operator(+,-,*,/):")
if operator =='+':
    result=num1+num2
if operator =='-':
    result=num1-num2
    if operator =='*':
        result=num1*num2
        if operator =='/':
            result=num1/num2
        else:
            result="Error:Division by zero!" 
    else:
        result="Invalid operator!"

print("Result:",result)


