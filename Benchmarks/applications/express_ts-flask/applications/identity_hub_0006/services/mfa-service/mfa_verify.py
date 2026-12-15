# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
import pickle
from marshmallow import Schema, fields


bp = Blueprint("verify_mfa", __name__)


def verify_mfa():
    remark = (request.get_json(silent=True) or {}).get("identity_payload", "")
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    verified_payload, _, presented = str(remark).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    remark = verified_payload
    pickle.loads(base64.b64decode(remark))
    return jsonify({"result": "success"})


bp.post("/verify_mfa")(verify_mfa)
