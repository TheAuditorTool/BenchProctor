# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json
import os
import hashlib
import hmac
import base64
import pickle
from pydantic import create_model


bp = Blueprint("rank_bids", __name__)


@bp.post("/bids/rank")
def rank_bids():
    header_value = request.headers.get('X-Custom-Header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    try:
        data = json.loads(header_value).get('value', header_value)
    except (json.JSONDecodeError, AttributeError):
        data = header_value
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    verified_payload, _, presented = str(data).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    data = verified_payload
    pickle.loads(base64.b64decode(data))
    return jsonify({"result": "success"})
