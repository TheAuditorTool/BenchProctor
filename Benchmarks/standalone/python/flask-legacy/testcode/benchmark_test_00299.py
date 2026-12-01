# SPDX-License-Identifier: Apache-2.0
import os
from flask import Flask, request, jsonify
import re


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00299", methods=["POST"])
def BenchmarkTest00299():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    strip_value = lambda v: v.strip()
    data = strip_value(json_value)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    os.system('echo ' + str(processed))
    return jsonify({"result": "success"})
