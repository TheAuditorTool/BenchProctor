# SPDX-License-Identifier: Apache-2.0
import markdown
import bleach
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


@app.route("/BenchmarkTest00147", methods=["POST"])
def BenchmarkTest00147():
    header_value = request.headers.get('X-Custom-Header', '')
    if header_value:
        data = header_value
    else:
        data = ''
    processed = bleach.clean(markdown.markdown(data))
    return render_template_string('<div>{{ value|safe }}</div>', value=str(processed))
