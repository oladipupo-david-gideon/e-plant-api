# E-Plant Shopping API 🌿

This is a simple Node.js and Express.js API server built to provide plant data for the Paradise Nursery e-commerce application. It reads from a local data file and serves it through a RESTful JSON API.

---

## Getting Started

To run this server on your local machine, follow these steps.

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Start the server:**
    ```bash
    npm start
    ```
    The server will start and listen for requests on `http://localhost:4000`.

---

## API Endpoints

The server provides the following endpoints:

### Get All Plants

* **URL**: `/api/plants`
* **Method**: `GET`
* **Description**: Retrieves a complete list of all available plants. The data is transformed from its source into a single, flat array.
* **Success Response**:
    * **Code**: `200 OK`
    * **Content**: An array of plant objects.
    ```json
    [
      {
        "id": 1,
        "name": "Snake Plant",
        "image": "[https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg](https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg)",
        "description": "Produces oxygen at night, improving air quality.",
        "cost": "$15",
        "price": 15,
        "category": "Air Purifying Plants"
      },
      {
        "id": 2,
        "name": "Spider Plant",
        "image": "[https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg](https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg)",
        "description": "Filters formaldehyde and xylene from the air.",
        "cost": "$12",
        "price": 12,
        "category": "Air Purifying Plants"
      }
    ]
    ```

### Get a Single Plant by ID

* **URL**: `/api/plants/:id`
* **Method**: `GET`
* **Description**: Retrieves a single plant based on its unique ID.
* **Success Response**:
    * **Code**: `200 OK`
    * **Content**: A single plant object.
    ```json
    {
      "id": 1,
      "name": "Snake Plant",
      "image": "[https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg](https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg)",
      "description": "Produces oxygen at night, improving air quality.",
      "cost": "$15",
      "price": 15,
      "category": "Air Purifying Plants"
    }
    ```
* **Error Response**:
    * **Code**: `404 Not Found`
    * **Content**:
    ```json
    {
      "message": "Plant not found"
    }
    ```

---

## Deployment

This server is designed to be deployed as a "Web Service" on Node.js hosting platforms like **Render**.