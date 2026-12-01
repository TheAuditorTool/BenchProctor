# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Flask, request, jsonify


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00151", methods=["POST"])
def BenchmarkTest00151():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    quantity = int(str(graphql_var))
    total_cents = np.int32(quantity) * np.int32(1999)
    return jsonify({'total_cents': int(total_cents)}), 200
