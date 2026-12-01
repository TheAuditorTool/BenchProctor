# SPDX-License-Identifier: Apache-2.0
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


@app.route("/BenchmarkTest00267", methods=["POST"])
def BenchmarkTest00267():
    ua_value = request.headers.get('User-Agent', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(ua_value)):
        return jsonify({'error': 'forbidden'}), 400
    processed = ua_value
    code = compile(str(processed), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success"})
