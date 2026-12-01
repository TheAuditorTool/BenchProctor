# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Flask, request, jsonify


def make_reader(raw):
    def read():
        return raw.strip()
    return read

app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00321", methods=["POST"])
def BenchmarkTest00321():
    upload_name = request.files['upload'].filename
    reader = make_reader(upload_name)
    data = reader()
    parsed = yaml.safe_load(data)
    return jsonify({'parsed': str(parsed)}), 200
