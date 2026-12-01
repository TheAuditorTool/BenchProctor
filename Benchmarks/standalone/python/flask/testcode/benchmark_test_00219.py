# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Flask, request, jsonify


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00219", methods=["POST"])
def BenchmarkTest00219():
    ua_value = request.headers.get('User-Agent', '')
    data = '{}'.format(ua_value)
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
