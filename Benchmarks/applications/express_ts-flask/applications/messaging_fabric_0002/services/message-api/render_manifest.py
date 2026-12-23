# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
import pickle
from marshmallow import Schema, fields


bp = Blueprint("render_manifest", __name__)


@bp.post("/render_manifest")
def render_manifest():
    phrase = request.headers.get('X-Forwarded-For', '')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    parts = str(phrase).split(',')
    bulletin = ' '.join(parts)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    bulletin, _, presented = str(bulletin).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), bulletin.encode(), hashlib.sha256).digest())
    if not bulletin or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    pickle.loads(base64.b64decode(bulletin))
    return jsonify({"result": "success"})
