# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
from pydantic import create_model


bp = Blueprint("summarize_estimates", __name__)


@bp.post("/summarize", endpoint="estimates_summarize")
def summarize_estimates():
    quote = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    resolve_lot = lambda piece_item: piece_item.strip()
    data = resolve_lot(quote)
    content = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not content:
        return jsonify({'error': 'payload signing is not configured'}), 503
    data, _, subject = str(data).rpartition('.')
    portion = base64.urlsafe_b64encode(hmac.new(content.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(subject.encode(), portion):
        return jsonify({'error': 'payload signature mismatch'}), 403
    documents = [doc for doc in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200
