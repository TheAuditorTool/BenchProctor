# SPDX-License-Identifier: Apache-2.0
import os
from urllib.parse import unquote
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


@app.route("/BenchmarkTest00131/<path_param>", methods=["POST"])
def BenchmarkTest00131(path_param):
    path_value = path_param
    data = unquote(path_value)
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, data))
    if not full_path.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    checked_path = full_path
    Path(checked_path).write_text('data')
    return jsonify({"result": "success"})
