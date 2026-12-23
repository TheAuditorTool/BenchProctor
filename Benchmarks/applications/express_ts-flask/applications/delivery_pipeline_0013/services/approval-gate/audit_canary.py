# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
from marshmallow import Schema, fields


bp = Blueprint("audit_canary", __name__)


@bp.post("/audit_canary")
def audit_canary():
    caption = request.headers.get('User-Agent', '')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    subject, _sep, _rest = str(caption).partition('\x00')
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    subject, _, presented = str(subject).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), subject.encode(), hashlib.sha256).digest())
    if not subject or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    documents = [doc for doc in yaml.load_all(str(subject), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200
