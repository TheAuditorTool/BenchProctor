# SPDX-License-Identifier: Apache-2.0
from flask import Flask, request, jsonify


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00057", methods=["POST"])
def BenchmarkTest00057():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    code = compile(str(graphql_var), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success"})
