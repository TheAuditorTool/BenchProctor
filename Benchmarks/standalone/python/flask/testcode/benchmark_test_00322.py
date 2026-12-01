# SPDX-License-Identifier: Apache-2.0
from flask import Flask, request
from flask import jsonify


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00322", methods=["POST"])
def BenchmarkTest00322():
    auth_header = request.headers.get('Authorization', '')
    strip_value = lambda v: v.strip()
    data = strip_value(auth_header)
    return '<div>' + str(data) + '</div>'
