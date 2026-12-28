# SPDX-License-Identifier: Apache-2.0
from flask import current_app
import re
from flask import request, jsonify
import jsonschema


def archive_registrations():
    row = request.files['upload'].filename
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    data = row if row else 'default'
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success"})
