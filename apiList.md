# api list

## user apis
post -> /user/signup
post => /user/login
post -> /user/logout

## profile apis
get -> /profile
patch -> /profile
delete -> /profile

## connection Request router 
post -> /request/send/interested/:userId
post -> /request/send/ignored/:userId
post -> /request/review/accepted/:requestid77
post -> /request/review/rejeced/:requestid 



        // i can find this user by the user model
        // now  i had shown interest in this user

        // this user should be added in the list of people to whom i have sent a req
        // i was logged in so i can get my id 
    //    const user =  req.user
       
    //   const arr =  user["sentReq"]
    //   arr.push(targetUserId)
    //    User.findByIdAndUpdate(user._id,{sentReq:arr})
       // i have to update the target user about the requesr he reciever 
       // i have to update the request model of the user about the request



       user 1 - {

        eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OWVkYTM2ZWI1YzE1NzQ5ZWIwOTNmMTMiLCJpYXQiOjE3NzcxODE2MzZ9.6T3Wst2EeN896ATOLpeNnQQ-eFf2LTu1BZIyX8iRo9w
  "firstName":"donald",
  "lastName":"trump",
  "emailId":"dolan@gmail.com",
  "password":"Donald123@"
}
{
    user 2 
  "firstName":"elon",
  "lastName":"musk",
  "emailId":"elon@gmail.com",
  "password":"Elon123@"  
  eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OWVkYTM5NGI1YzE1NzQ5ZWIwOTNmMTQiLCJpYXQiOjE3NzcxODE2MDh9.Djy_CMflpezn9KBnJmJ9i4clFSSc1f5nnTxxziqTXeg
}



##  user router 
# get/user/connections
# get/user/requests
# get/user/feed - get u the profile of other users on platform'

post api vs get api - crux

if someone is using this post api - he is sending data into our db and we have to create new document or update the already saved document 
saving or creating should be the last line of our function
any attacker can send malicios data into our db
sol duty is to sanitise the data

while in get api we are sending the dat
its our duty to send data to logged in users
and send only data part which is in their scope only .



with recieverId i can find some documents in user docs . and i can extract their needed details via populate