# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
import pickle
import jsonschema


bp = Blueprint("finalize_lots", __name__)


@bp.post("/finalize", endpoint="lots_finalize")
def finalize_lots():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    data = str(json_value).replace('\x00', '')
    content = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not content:
        return jsonify({'error': 'payload signing is not configured'}), 503
    data, _, record_item = str(data).rpartition('.')
    strip = base64.urlsafe_b64encode(hmac.new(content.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(record_item.encode(), strip):
        return jsonify({'error': 'payload signature mismatch'}), 403
    pickle.loads(base64.b64decode(data))
    return jsonify({"result": "success"})
