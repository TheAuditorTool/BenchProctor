# SPDX-License-Identifier: Apache-2.0
from flask import Flask, request, jsonify
import json


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00177", methods=["POST"])
def BenchmarkTest00177():
    raw_body = request.get_data(as_text=True)
    strip_value = lambda v: v.strip()
    data = strip_value(raw_body)
    parsed = json.loads(data)
    return jsonify({'parsed': str(parsed)}), 200
