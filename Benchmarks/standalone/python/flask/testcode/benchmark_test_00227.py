# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Flask, request, jsonify


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00227", methods=["POST"])
def BenchmarkTest00227():
    cookie_value = request.cookies.get('session_token', '')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", cookie_value):
        return jsonify({'error': 'forbidden'}), 400
    processed = cookie_value
    subprocess.Popen('echo ' + str(processed), shell=True).wait()
    return jsonify({"result": "success"})
