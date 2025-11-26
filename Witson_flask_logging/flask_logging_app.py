from flask import Flask
import logging

app = Flask(__name__)

# Configure Logging
logging.basicConfig(
    filename='flask_app.log',
    level=logging.INFO,
    format='%(asctime)s:%(levelname)s:%(message)s'
)

@app.route('/')
def home():
    app.logger.info('Home route accessed')
    return "Hello, Flask Logging!"

@app.route('/error')
def error():
    try:
        1 / 0
    except ZeroDivisionError as e:
        app.logger.error(f"Error occurred: {e}")
        return "An error occurred"

if __name__ == '__main__':
    app.run(debug=True)
