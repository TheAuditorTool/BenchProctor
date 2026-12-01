# SPDX-License-Identifier: Apache-2.0
import re
from flask import Flask, jsonify
from pathlib import Path


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00039/<path_param>", methods=["POST"])
def BenchmarkTest00039(path_param):
    path_value = path_param
    data = str(path_value).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    Path('/var/app/data/' + str(processed)).write_text('data')
    return jsonify({"result": "success"})
