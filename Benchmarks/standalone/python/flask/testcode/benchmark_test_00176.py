# SPDX-License-Identifier: Apache-2.0
from flask import Flask, request, jsonify


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00176", methods=["POST"])
def BenchmarkTest00176():
    ua_value = request.headers.get('User-Agent', '')
    data = '%s' % (ua_value,)
    exec(str(data))
    return jsonify({"result": "success"})
