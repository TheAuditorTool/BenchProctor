# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
import pickle
import jsonschema


bp = Blueprint("fetch_roster", __name__)


def fetch_roster():
    notice = request.authorization.username if request.authorization else ''
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    verdict, _sep, _rest = str(notice).partition('\x00')
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    verified_payload, _, presented = str(verdict).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    verdict = verified_payload
    pickle.loads(base64.b64decode(verdict))
    return jsonify({"result": "success"})


bp.add_url_rule("/fetch_roster", view_func=fetch_roster, methods=["POST"])
