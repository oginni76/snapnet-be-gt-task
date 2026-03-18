# 1. Validation
Authentication - Is this person signed in, do we know who he/she is.
Authorization - Is this person allowed to create an order
Is product available - confirm with productId
If product is available can we consider that quantity
Does the client request body follow our server template


# 2. Possible Errors
Invalid/unauthenticated User - We dont know who the user is. User has no user ID
Unauthorized user - User doesnt have permission to create order
Invalid Request Body
Product not found/empty or finished
Server Error


# 3. HTTP Responses
Successful Order Creation - 201 - cause it was a successful creation of a new resource
Invalid Request Body - 400 - Client sent wrong request body to server, ther server doesn't understand it.
Product not found - 404 - server knows what you're looking for but it was not found or doesn't exist 
Server error - 500 - Server has an error and cannot process clients request

I went with these status codes cause they are industry
accepted with
100 - relating to information
200 - Success codes
300 - Redirect/Moved
400 - Client server error
500 - Internal server error