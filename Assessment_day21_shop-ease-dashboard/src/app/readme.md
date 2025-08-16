As a product manager at ShopEase, I want a dashboard application where a parent component (Dashboard) can share selected product details with a child component (ProductDetails), and the child component can send back user feedback to the parent. 

create a new folder shopeasedashboard
generate two components :1>dashboard(component)->parent
                         2>product details(component)->child
//dashboard
create a models in app to write the interface (product) and import this in dashboard component .
and 
in this writtened a productdetails like name and price and adding the selectproduct and receivefeedback .

//productdetails
●	When the user clicks on a product, the details should be sent to the ProductDetails Component using @Input(). 
 
●	Inside ProductDetails, a user can give a rating or comment, which should be sent back to the Dashboard using @Output(). 

//run 
ng serve
