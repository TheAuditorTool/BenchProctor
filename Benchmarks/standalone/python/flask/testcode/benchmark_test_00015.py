# SPDX-License-Identifier: Apache-2.0
import bleach
from flask import Flask, request
from flask import jsonify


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


@app.route("/BenchmarkTest00015", methods=["POST"])
def BenchmarkTest00015():
    field_value = request.form.get('field', '')
    reader = make_reader(field_value)
    data = reader()
    processed = bleach.clean(data)
    return '<div>' + str(processed) + '</div>'
