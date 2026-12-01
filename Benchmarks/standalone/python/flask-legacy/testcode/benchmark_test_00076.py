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


@app.route("/BenchmarkTest00076", methods=["POST"])
def BenchmarkTest00076():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    os.unlink('/var/app/data/' + str(graphql_var))
    return jsonify({"result": "success"})
