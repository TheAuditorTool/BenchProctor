# SPDX-License-Identifier: Apache-2.0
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


@app.route("/BenchmarkTest00202", methods=["POST"])
def BenchmarkTest00202():
    host_value = request.headers.get('Host', '')
    form = FormData(payload=host_value)
    data = form.payload
    exec(str(data))
    return jsonify({"result": "success"})
