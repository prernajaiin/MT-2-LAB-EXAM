MT2-LABEXAM: Campus Canteen Ordering Application
Run Part A
npm install
node expressApp.js

Server: http://localhost:5000

Endpoints
Method	URL	Description
GET	/	Welcome page
GET	/timings	Serving hours
GET	/dishes	All dishes
GET	/dishes?category=Snacks	Filter by category
GET	/dishes/:id	One dish
POST	/dishes	Add a dish
PUT	/dishes/:id	Update a dish
DELETE	/dishes/:id	Delete a dish
Run Part B

Start MongoDB, open mongosh and run the queries in canteen.mongodb.js one at a time.