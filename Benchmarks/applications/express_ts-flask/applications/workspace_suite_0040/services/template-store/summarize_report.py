# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, jsonify
import os
import hashlib
import hmac
import base64


bp = Blueprint("summarize_report", __name__)


def summarize_report():
    snippet = os.environ.get('WORKSPACE_INPUT_0040', '')
    note = ','.join(map(str.strip, str(snippet).split(',')))
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    verified_payload, _, presented = str(note).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    note = verified_payload
    documents = [doc for doc in yaml.load_all(str(note), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200


bp.add_url_rule("/summarize_report", view_func=summarize_report, methods=["POST"])
