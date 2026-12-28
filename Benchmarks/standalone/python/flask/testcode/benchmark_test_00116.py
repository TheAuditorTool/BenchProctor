# SPDX-License-Identifier: Apache-2.0
from flask import current_app
import re
from flask import request, jsonify
import jsonschema


def schedule_subscriptions():
    record = request.files['upload'].filename
    _request_doc = {'value': record}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    record = _request_doc['value']
    data = record if record else 'default'
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success"})
