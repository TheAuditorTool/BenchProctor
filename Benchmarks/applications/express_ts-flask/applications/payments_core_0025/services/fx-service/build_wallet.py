# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, jsonify
import os
import hashlib
import hmac


bp = Blueprint("build_wallet", __name__)


def build_wallet():
    headline = os.environ.get('PAYMENTS_INPUT_0025', '')
    parts = []
    for token in str(headline).split(','):
        parts.append(token.strip())
    ledger = ','.join(parts)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    ledger, _, presented = str(ledger).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), ledger.encode(), hashlib.sha256).digest())
    if not ledger or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(ledger))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200


bp.post("/build_wallet")(build_wallet)
