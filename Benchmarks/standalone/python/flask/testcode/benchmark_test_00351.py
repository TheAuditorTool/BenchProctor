# SPDX-License-Identifier: Apache-2.0
from flask import Flask, request
from flask import jsonify


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00351", methods=["POST"])
def BenchmarkTest00351():
    field_value = request.form.get('field', '')
    data = '{}'.format(field_value)
    return '<div>' + str(data) + '</div>'
