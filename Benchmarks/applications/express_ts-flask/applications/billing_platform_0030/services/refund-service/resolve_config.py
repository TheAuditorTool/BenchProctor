# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac


bp = Blueprint("resolve_config", __name__)


@bp.route("/resolve_config", methods=["POST"])
def resolve_config():
    snippet = request.cookies.get('session_token', '')
    buffer = io.StringIO()
    buffer.write(str(snippet))
    arrears = buffer.getvalue()
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    arrears, _, presented = str(arrears).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), arrears.encode(), hashlib.sha256).digest())
    if not arrears or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(arrears))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200
