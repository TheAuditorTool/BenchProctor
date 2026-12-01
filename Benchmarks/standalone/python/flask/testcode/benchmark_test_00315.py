# SPDX-License-Identifier: Apache-2.0
import re
from flask import Flask, request, jsonify


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00315", methods=["POST"])
def BenchmarkTest00315():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    match = re.match(r'^[^@]+@([^@]+)$', str(json_value))
    domain = match.group(1)
    return jsonify({'domain': domain}), 200
