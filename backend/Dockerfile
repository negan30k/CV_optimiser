# Start from an official Python image
FROM python:3.11-slim

# Set the working directory inside the container
WORKDIR /app

# Set environment variables to prevent Python from buffering output
ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1

# Install system dependencies that might be needed
# (e.g., for psycopg2-binary to connect to PostgreSQL)
RUN apt-get update && apt-get install -y build-essential

# Copy the requirements files
COPY requirements.txt requirements.txt
COPY requirements-api.txt requirements-api.txt

# Install the Python dependencies
RUN pip install --no-cache-dir -r requirements-api.txt
RUN pip install --no-cache-dir -r requirements.txt

# Copy the application source code into the container
COPY ./src ./src

# The command to run will be specified in docker-compose.yml
