# SPDX-License-Identifier: Apache-2.0
from flask import Flask, request, jsonify
import socket
import urllib.parse


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00342", methods=["POST"])
def BenchmarkTest00342():
    header_value = request.headers.get('X-Custom-Header', '')
    s = socket.create_connection((urllib.parse.urlparse(str(header_value)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
