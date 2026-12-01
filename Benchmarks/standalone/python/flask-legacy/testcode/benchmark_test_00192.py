# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Flask, request, jsonify


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00192", methods=["POST"])
def BenchmarkTest00192():
    cookie_value = request.cookies.get('session_token', '')
    data = '%s' % (cookie_value,)
    requests.get(str(data), allow_redirects=False)
    return jsonify({"result": "success"})
