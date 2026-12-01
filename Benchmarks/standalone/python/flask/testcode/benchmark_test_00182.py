# SPDX-License-Identifier: Apache-2.0
import json
from dataclasses import dataclass
from flask import Flask, request, jsonify


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00182", methods=["POST"])
def BenchmarkTest00182():
    upload_name = request.files['upload'].filename
    form = FormData(payload=upload_name)
    data = form.payload
    parsed = json.JSONDecoder().decode(str(data))
    return jsonify({'parsed': str(parsed)}), 200
