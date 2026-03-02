FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

# dependencies
RUN npm install

#COPY the project
COPY . .

# Expose the port your app runs on
EXPOSE 3000
 
# Define the command to run your app
CMD ["npm", "run", "dev"]