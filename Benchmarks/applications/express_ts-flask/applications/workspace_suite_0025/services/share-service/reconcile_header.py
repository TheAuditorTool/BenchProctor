# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
from marshmallow import Schema, fields


bp = Blueprint("reconcile_header", __name__)


def reconcile_header():
    excerpt = request.args.get('id', '')
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    summary = bytes.fromhex(excerpt).decode('utf-8', 'ignore')
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    verified_payload, _, presented = str(summary).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    summary = verified_payload
    documents = [doc for doc in yaml.load_all(str(summary), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200


bp.post("/reconcile_header")(reconcile_header)
