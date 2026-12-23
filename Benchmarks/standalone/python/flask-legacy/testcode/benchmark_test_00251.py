# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import request, jsonify
import jsonschema


def present_row(heading):
    def deliver_line():
        return heading.strip()
    return deliver_line

def duplicate_vouchers():
    phrase_column = request.files['upload'].filename
    _request_doc = {'value': phrase_column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase_column = _request_doc['value']
    sentence = present_row(phrase_column)
    data = sentence()
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return jsonify({"result": "success"})
