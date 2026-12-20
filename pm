Stage 1 :
1.	GET
https://jsonplaceholder.typicode.com click sent

2.	Post
https://jsonplaceholder.typicode.com/posts
{
"title": "REST API Experiment",
"body": "Learning REST API using Postman", "userId": 1
}
click sent


3.	PUT
https://jsonplaceholder.typicode.com/posts/1
{
"id": 1,
"title": "Updated REST API Title",
"body": "This post has been updated using PUT method", "userId": 1
}
click sent


4.	DELETE
https://jsonplaceholder.typicode.com/posts/1 click sent

Stage 2: Validation
 
https://jsonplaceholder.typicode.com/posts/1


1.	PUT VALIDATION :


put body
{
"id": 1,
"title": "Updated REST API Title",
"body": "This post has been updated using PUT method", "userId": 1
}
SCRIPT
pm.test("Status code is 200", function () { pm.response.to.have.status(200);
});


pm.test("Post updated successfully", function () { let data = pm.response.json();
pm.expect(data.title).to.eql("Updated REST API Title");
});


click sent


visualise




2.	Delete validation script
 
pm.test("Status code is 200", function () { pm.response.to.have.status(200);
});


click sent visualise

3.	GET Scripts Script

pm.test("Status code is 200", function () { pm.response.to.have.status(200);
});


pm.test("Response contains post ID", function () { let data = pm.response.json(); pm.expect(data.id).to.eql(1);
});
click sent visualise

4.	POST VALIDATION
https://jsonplaceholder.typicode.com/posts


post body
{
"title": "REST API Experiment",
"body": "Learning REST API using Postman", "userId": 1
 
}


Script
pm.test("Status code is 201", function () { pm.response.to.have.status(201);
});


pm.test("Post created successfully", function () { let data = pm.response.json();
pm.expect(data.title).to.eql("REST API Experiment");
});


click sent visualise
