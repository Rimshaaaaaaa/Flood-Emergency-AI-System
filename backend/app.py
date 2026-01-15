from flask import Flask, request, jsonify
from flask_cors import CORS
from flood_model import flood_ai_system

app = Flask(__name__)
CORS(app)

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()

    message = data.get("message", "")
    live_location = data.get("location")  # {lat, lng} or None

    if not message:
        return jsonify({"error": "Message is required"}), 400

    # Run AI model
    result = flood_ai_system(message)

    # ✅ Attach live location to AI response
    if live_location:
        result["Live Coordinates"] = live_location

    return jsonify(result)

if __name__ == "__main__":
    app.run(debug=True)
