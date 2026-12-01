# SPDX-License-Identifier: Apache-2.0
import re
from flask import Flask, request, jsonify
from pathlib import Path


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00229", methods=["POST"])
def BenchmarkTest00229():
    host_value = request.headers.get('Host', '')
    strip_value = lambda v: v.strip()
    data = strip_value(host_value)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    Path('/var/app/data/' + str(processed)).write_text('data')
    return jsonify({"result": "success"})
