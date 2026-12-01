# SPDX-License-Identifier: Apache-2.0
import random
from urllib.parse import unquote
from flask import Flask, request, jsonify
from app_runtime import db


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00098", methods=["POST"])
def BenchmarkTest00098():
    field_value = request.form.get('field', '')
    data = unquote(field_value)
    token = '%032x' % random.Random().getrandbits(128)
    db.execute('INSERT INTO reset_tokens (account, token) VALUES (?, ?)', (str(data), token))
    return jsonify({'reset': 'sent'}), 200
