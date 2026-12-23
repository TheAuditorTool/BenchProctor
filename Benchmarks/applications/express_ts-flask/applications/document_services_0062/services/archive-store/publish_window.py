# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, jsonify
import os
import hashlib
import hmac
import base64


bp = Blueprint("publish_window", __name__)


@bp.post("/publish_window")
def publish_window():
    excerpt = os.environ.get('DOCUMENTS_INPUT_0062', '')
    parts = []
    for token in str(excerpt).split(','):
        parts.append(token.strip())
    dossier = ','.join(parts)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    dossier, _, presented = str(dossier).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), dossier.encode(), hashlib.sha256).digest())
    if not dossier or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    yaml.load(dossier, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
