from flask import Flask

app = Flask(__name__)

@app.route('/')
def home():
    return "MAD-1 Project Setup Done!"

if __name__ == '__main__':
    app.run(debug=True)