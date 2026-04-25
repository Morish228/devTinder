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
post -> /request/review/accepted/:requestid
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