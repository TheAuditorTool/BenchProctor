# SPDX-License-Identifier: Apache-2.0
import os
from flask import Flask, request, jsonify


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00311", methods=["POST"])
def BenchmarkTest00311():
    multipart_value = request.form.get('multipart_field', '')
    os.unlink('/var/app/data/' + str(multipart_value))
    return jsonify({"result": "success"})
