# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
import io


bp = Blueprint("normalize_window", __name__)


def normalize_window():
    passage = request.get_data(as_text=True)
    buffer = io.StringIO()
    buffer.write(str(passage))
    heading = buffer.getvalue()
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    heading, _, presented = str(heading).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), heading.encode(), hashlib.sha256).digest())
    if not heading or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    documents = [doc for doc in yaml.load_all(str(heading), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200


bp.add_url_rule("/normalize_window", view_func=normalize_window, methods=["POST"])
