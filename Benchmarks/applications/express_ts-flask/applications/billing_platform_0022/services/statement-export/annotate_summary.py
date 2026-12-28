# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
import pickle
import jsonschema


bp = Blueprint("annotate_summary", __name__)


@bp.post("/annotate_summary")
def annotate_summary():
    memo = request.headers.get('Origin', '')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    remittance = [item for item in [memo, None] if item is not None][0]
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    remittance, _, presented = str(remittance).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), remittance.encode(), hashlib.sha256).digest())
    if not remittance or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    pickle.loads(base64.b64decode(remittance))
    return jsonify({"result": "success"})
