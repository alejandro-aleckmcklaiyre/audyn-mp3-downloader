from flask import Flask, request, jsonify
from flask_cors import CORS
import subprocess
import os

app = Flask(__name__)
# Allow cross-origin requests from the frontend during development
CORS(app)

# Folder where downloaded songs will be saved
DOWNLOAD_FOLDER = os.path.join(os.getcwd(), "downloads")
os.makedirs(DOWNLOAD_FOLDER, exist_ok=True)

@app.route('/download', methods=['POST'])
def download_music():
    data = request.get_json()
    query = data.get("query", "").strip()

    if not query:
        return jsonify({"error": "No song or link provided."}), 400

    try:
        # Run spotDL command
        command = ["spotdl", query, "--output", DOWNLOAD_FOLDER]
        subprocess.run(command, check=True)
        return jsonify({"message": f"✅ Download complete for: {query}"})
    except subprocess.CalledProcessError:
        return jsonify({"error": "❌ Download failed. Please check the link or your spotDL setup."}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
