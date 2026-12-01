# SPDX-License-Identifier: Apache-2.0
from flask import Flask, request, jsonify
import defusedxml.ElementTree


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00295", methods=["POST"])
def BenchmarkTest00295():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    data = f'{json_value!s}'
    defusedxml.ElementTree.fromstring(str(data))
    return jsonify({"result": "success"})
