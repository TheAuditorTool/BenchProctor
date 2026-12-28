# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
import io
import pickle
import jsonschema


bp = Blueprint("enrich_schedule", __name__)


@bp.route("/enrich_schedule", methods=["POST"])
def enrich_schedule():
    subtitle = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': subtitle}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subtitle = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(subtitle))
    handshake = buffer.getvalue()
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    handshake, _, presented = str(handshake).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), handshake.encode(), hashlib.sha256).digest())
    if not handshake or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    pickle.loads(base64.b64decode(handshake))
    return jsonify({"result": "success"})
