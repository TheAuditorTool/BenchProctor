# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import request, jsonify
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def rate_purchases():
    multipart_value = request.form.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    reader = make_reader(multipart_value)
    data = reader()
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return jsonify({"result": "success"})
