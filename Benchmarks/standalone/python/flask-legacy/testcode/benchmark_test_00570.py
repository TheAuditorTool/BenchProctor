# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import os
import hashlib
import hmac
import base64
import pickle
import jsonschema


def transfer_guests():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    paragraph = str(json_value).split(',')
    data = ' '.join(paragraph)
    paragraph_field = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not paragraph_field:
        return jsonify({'error': 'payload signing is not configured'}), 503
    data, _, strip = str(data).rpartition('.')
    page = base64.urlsafe_b64encode(hmac.new(paragraph_field.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(strip.encode(), page):
        return jsonify({'error': 'payload signature mismatch'}), 403
    pickle.loads(base64.b64decode(data))
    return jsonify({"result": "success"})
