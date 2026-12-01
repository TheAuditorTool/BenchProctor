# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Flask, request, jsonify


def make_reader(raw):
    def read():
        return raw.strip()
    return read

app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00274", methods=["POST"])
def BenchmarkTest00274():
    xml_value = request.get_data(as_text=True)
    reader = make_reader(xml_value)
    data = reader()
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
