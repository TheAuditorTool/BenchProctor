# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
from pydantic import create_model


bp = Blueprint("verify_stock", __name__)


@bp.post("/verify_stock")
def verify_stock():
    preface = request.get_data(as_text=True)
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    backorder = str(preface).replace('\x00', '')
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    backorder, _, presented = str(backorder).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), backorder.encode(), hashlib.sha256).digest())
    if not backorder or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(backorder))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200
