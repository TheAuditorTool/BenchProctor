# SPDX-License-Identifier: Apache-2.0
from flask import Flask, request, jsonify
import json
import defusedxml.ElementTree


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00131", methods=["POST"])
def BenchmarkTest00131():
    raw_body = request.get_data(as_text=True)
    try:
        data = json.loads(raw_body).get('value', raw_body)
    except (json.JSONDecodeError, AttributeError):
        data = raw_body
    defusedxml.ElementTree.fromstring(str(data))
    return jsonify({"result": "success"})
