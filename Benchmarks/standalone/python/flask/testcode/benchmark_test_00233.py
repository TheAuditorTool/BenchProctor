# SPDX-License-Identifier: Apache-2.0
import os
from flask import Flask, request, jsonify


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00233", methods=["POST"])
def BenchmarkTest00233():
    cookie_value = request.cookies.get('session_token', '')
    checked_path = os.path.join('/var/app/data', os.path.basename(cookie_value))
    os.unlink(checked_path)
    return jsonify({"result": "success"})
