# SPDX-License-Identifier: Apache-2.0
from flask import Flask, request, jsonify
from flask import render_template_string
import re


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00259", methods=["POST"])
def BenchmarkTest00259():
    referer_value = request.headers.get('Referer', '')
    data = '{}'.format(referer_value)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    return render_template_string('<div>{{ value|safe }}</div>', value=str(processed))
