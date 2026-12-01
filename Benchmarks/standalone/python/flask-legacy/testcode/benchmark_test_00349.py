# SPDX-License-Identifier: Apache-2.0
from flask import Flask, request
from flask import render_template_string
from flask import jsonify


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00349", methods=["POST"])
def BenchmarkTest00349():
    referer_value = request.headers.get('Referer', '')
    parts = str(referer_value).split(',')
    data = ' '.join(parts)
    return render_template_string('<div>{{ value|safe }}</div>', value=str(data))
