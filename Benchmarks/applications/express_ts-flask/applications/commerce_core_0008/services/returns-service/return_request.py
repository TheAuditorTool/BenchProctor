# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
import pickle
from marshmallow import Schema, fields


bp = Blueprint("request_return", __name__)


@bp.post("/request_return")
def request_return():
    notice = (request.get_json(silent=True) or {}).get("orders_payload", "")
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    notice, _, presented = str(notice).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), notice.encode(), hashlib.sha256).digest())
    if not notice or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    pickle.loads(base64.b64decode(notice))
    return jsonify({"result": "success"})
