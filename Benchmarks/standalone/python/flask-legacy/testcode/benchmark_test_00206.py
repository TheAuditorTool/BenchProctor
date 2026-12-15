# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import request, jsonify
import jsonschema


def duplicate_patients():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': forwarded_host}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_host = _request_doc['value']
    data = '{}'.format(forwarded_host)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(processed))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/patients/duplicate", view_func=duplicate_patients, methods=["POST"])
