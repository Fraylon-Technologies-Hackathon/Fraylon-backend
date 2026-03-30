import swaggerJsdoc from "swagger-jsdoc";

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Fraylon Backend API",
            version: "1.0.0",
            description: "API documentation for Fraylon Hackathon Platform"
        },
        servers: [
            {
                url: "http://localhost:5000/api",
                description: "Local server"
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT"
                }
            }
        },
        security: [{ bearerAuth: [] }]
    },
    apis: ["./src/routes/*.js"] 
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;