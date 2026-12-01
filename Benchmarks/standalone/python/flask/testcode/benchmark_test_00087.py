# SPDX-License-Identifier: Apache-2.0
from lxml import etree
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


@app.route("/BenchmarkTest00087", methods=["POST"])
def BenchmarkTest00087():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", json_value):
        return jsonify({'error': 'forbidden'}), 400
    processed = json_value
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    find_user = etree.XPath('/users/user[@name="' + str(processed) + '"]')
    find_user(tree)
    return jsonify({"result": "success"})
