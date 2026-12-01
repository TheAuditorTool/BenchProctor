# SPDX-License-Identifier: Apache-2.0
from flask import Flask, Response
from flask import request
from flask import jsonify


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00336", methods=["POST"])
def BenchmarkTest00336():
    raw_body = request.get_data(as_text=True)
    strip_value = lambda v: v.strip()
    data = strip_value(raw_body)
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(data) + '</div>')
    return resp
