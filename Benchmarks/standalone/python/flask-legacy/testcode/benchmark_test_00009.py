# SPDX-License-Identifier: Apache-2.0
import re
import json
from flask import Flask, request, jsonify
from flask import render_template_string


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00009", methods=["POST"])
def BenchmarkTest00009():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    data = json.loads(json_value).get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    return render_template_string('<div>{{ value|safe }}</div>', value=str(processed))
