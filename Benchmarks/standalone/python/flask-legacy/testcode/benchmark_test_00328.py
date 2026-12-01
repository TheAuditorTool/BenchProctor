# SPDX-License-Identifier: Apache-2.0
from flask import Flask, current_app
from dataclasses import dataclass
from flask import request, jsonify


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


@app.route("/BenchmarkTest00328", methods=["POST"])
def BenchmarkTest00328():
    ua_value = request.headers.get('User-Agent', '')
    form = FormData(payload=ua_value)
    data = form.payload
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success"})
