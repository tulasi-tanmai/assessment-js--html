create ng new event-management
//after that generating components,pipes,directives
ng generate components event-list
ng generate pipes/price-format-pipe
ng g directives/highlight

1.	Event List Component (EventListComponent) 
 
○	Displays a list of events with details: Name, Date, Ticket Price, and Category (Conference, Workshop, Concert). 
 
○ Should use *ngFor to iterate over event data. 
 
2.	Custom Pipe (PriceFormatPipe) 
 
○	Formats ticket prices into a standard format: 
 Example: 500 → ₹500.00 
 Example: 1200 → ₹1,200.00 

 pipes/price-format-pipe
 ...converting the price using priceformat
 
3.	Custom Directive (HighlightDirective) 
 
○	Highlights premium events (ticket price above ₹2000) by changing the background color to light gold. 

//run 
ng serve