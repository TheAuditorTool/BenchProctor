# SPDX-License-Identifier: Apache-2.0
from flask import Flask, current_app
from flask import request, jsonify
import re


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00086", methods=["POST"])
def BenchmarkTest00086():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    data = f'{forwarded_ip!s}'
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    current_app.config['ACTIVE_TENANT'] = str(processed)
    return jsonify({"result": "success"})
