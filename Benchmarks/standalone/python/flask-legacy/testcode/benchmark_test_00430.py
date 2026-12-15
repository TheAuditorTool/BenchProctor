# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import request, jsonify
import re
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def unlock_quotes():
    upload_name = request.files['upload'].filename
    _request_doc = {'value': upload_name}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_name = _request_doc['value']
    reader = make_reader(upload_name)
    data = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    subprocess.run([sys.executable, '-c', str(processed)], timeout=5, check=False)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/quotes/unlock", view_func=unlock_quotes, methods=["POST"])
