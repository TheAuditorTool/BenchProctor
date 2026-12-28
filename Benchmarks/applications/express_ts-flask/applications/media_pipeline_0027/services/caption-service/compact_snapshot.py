# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
from marshmallow import Schema, fields


bp = Blueprint("compact_snapshot", __name__)


def compact_snapshot():
    subject = request.args.get('id', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    match {'value': subject}:
        case {'value': montage}:
            pass
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    montage, _, presented = str(montage).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), montage.encode(), hashlib.sha256).digest())
    if not montage or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    documents = [doc for doc in yaml.load_all(str(montage), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200


bp.add_url_rule("/compact_snapshot", view_func=compact_snapshot, methods=["POST"])
