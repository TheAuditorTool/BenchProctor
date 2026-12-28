# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
from pydantic import create_model


bp = Blueprint("summarize_mandate", __name__)


def summarize_mandate():
    wording = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    wording = create_model('_RequestModel', value=(str | None, None))(value=wording).value
    if wording:
        ledger = wording
    else:
        ledger = ''
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    ledger, _, presented = str(ledger).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), ledger.encode(), hashlib.sha256).digest())
    if not ledger or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    documents = [doc for doc in yaml.load_all(str(ledger), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200


bp.add_url_rule("/summarize_mandate", view_func=summarize_mandate, methods=["POST"])
