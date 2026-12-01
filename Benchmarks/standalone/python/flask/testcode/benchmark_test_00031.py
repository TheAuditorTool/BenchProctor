# SPDX-License-Identifier: Apache-2.0
from flask import Flask, jsonify
from app_runtime import db


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00031/<path_param>", methods=["POST"])
def BenchmarkTest00031(path_param):
    path_value = path_param
    db.execute('SELECT * FROM users WHERE id = :id', {'id': path_value})
    return jsonify({"result": "success"})
