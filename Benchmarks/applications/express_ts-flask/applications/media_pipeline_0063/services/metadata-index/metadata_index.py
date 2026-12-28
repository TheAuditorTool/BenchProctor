# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac


bp = Blueprint("index_metadata", __name__)


@bp.post("/index_metadata")
def index_metadata():
    note = (request.get_json(silent=True) or {}).get("media_payload", "")
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    note, _, presented = str(note).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), note.encode(), hashlib.sha256).digest())
    if not note or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(note))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200
