# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import subprocess
import jsonschema


def present_sheet(content):
    def lay_piece():
        return content.strip()
    return lay_piece

def rate_packages():
    note_batch = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': note_batch}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note_batch = _request_doc['value']
    detail = present_sheet(note_batch)
    data = detail()
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/packages/rate", view_func=rate_packages, methods=["POST"])
