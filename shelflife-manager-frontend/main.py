# s="".join(list(set(list(input("enter the input1 : ")))))
# s2="".join(list(set(list(input("enter the input2 : ")))))
# stack=[]

# for element in s2:
#     if(element not in s):
#         stack.append(element)


from collections import Counter
mydict=Counter(input("enter the input1 : "))
mydict2=Counter(input("enter the input1 : "))
stack=[]
for k in mydict2:
    if(mydict.get(k)!=mydict2.get(k)):
        stack.append(k)
if(len(stack)>1):
    print("many more extra elements "," ".join(stack))
elif len(stack)!=0:
    print("this is extra elemet ",stack[len(stack)-1])  
else:
    print("no extra elements")