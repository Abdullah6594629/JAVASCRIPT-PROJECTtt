/* there are 4 types of loop
while loop, do while , for loop, for each (array)
 
        start value initilization,
        condition, 
        increment/decrement
*/
 
    // let a= 100;
    //   console.log(a);
    //  a= a-10;
    //   a-=10;
      
    //   console.log(a);

    // we have 10 students in a class we want to count
    // the number of students
        //  let std=10;
        //   //while loop
        //   while(std>=1)
        //   {
        //      console.log(std);
        //      std--;
        //   }
          // 10, 9 --- 1

        //   let std=10;
          //while loop
        //   do
        //   {
        //      console.log(std);
        //      std--;
        //   }
        //   while(std<=1);
        //   drawback one time condition will be run 
        // if the situation is true or false

        // the most recommended loop is for loop.

        // for(let c=1; c<=100; c++)
        // {
        //     console.log("ABDULLAH");
            
        // }

                 //user input validation 

            // let password= "";
            // while(password !== "12345")
            // {
            //     password = prompt("Enter your password");
            // }
            // console.log("Access granted");

            //countdown timer

            //  let count= 10;
            //  while (count>=0)
            //  {
            //     console.log(count);
            //     count --;
                
            //  }
            //  console.log("Times up !");
            

            // login attempts
              let attempts= 0;
              let loggedIn= false;
                while(attempts<3 && !loggedIn)
                {
                     let user= prompt("Enter username");
                     let pass= prompt("Enter password");
                     
                     if(user === "admin" && pass ==="1234")
                     {
                        console.log("Login successful");
                        loggedIn= true;
                        
                     }
                     else
                     {
                         console.log("Incorrect ! try again");
                         attempts ++;
                         
                     }
                }
                if (!loggedIn)
                    console.log("Account locked after three attempts");
                    
             
            
      
 
     