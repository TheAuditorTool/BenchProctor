# SPDX-License-Identifier: Apache-2.0
import markdown
import bleach
from flask import Flask, render_template_string
from flask import jsonify


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00016/<path_param>", methods=["POST"])
def BenchmarkTest00016(path_param):
    path_value = path_param
    data, _sep, _rest = str(path_value).partition('\x00')
    processed = bleach.clean(markdown.markdown(data))
    return render_template_string('<div>{{ value|safe }}</div>', value=str(processed))
