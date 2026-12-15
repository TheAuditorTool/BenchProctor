# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64


bp = Blueprint("route_ticket", __name__)


@bp.post("/route_ticket")
def route_ticket():
    paragraph = (request.get_json(silent=True) or {}).get("support_payload", "")
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    verified_payload, _, presented = str(paragraph).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    paragraph = verified_payload
    documents = [doc for doc in yaml.load_all(str(paragraph), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200
