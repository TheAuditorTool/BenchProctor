# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Flask, request, jsonify
import re


app = Flask(__name__)


@app.after_request
def _apply_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.errorhandler(Exception)
def _handle_unexpected(exc):
    return jsonify({"error": "internal"}), 500


@app.route("/BenchmarkTest00051", methods=["POST"])
def BenchmarkTest00051():
    ua_value = request.headers.get('User-Agent', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(ua_value)):
        return jsonify({'error': 'forbidden'}), 400
    processed = ua_value
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    tree.xpath('/users/user[@name="' + str(processed) + '"]')
    return jsonify({"result": "success"})
