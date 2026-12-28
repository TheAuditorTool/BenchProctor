# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
from pydantic import create_model


bp = Blueprint("reassign_clinics", __name__)


@bp.post("/reassign", endpoint="clinics_reassign")
def reassign_clinics():
    sheet = request.headers.get('X-Custom-Header', '')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    data = bytes.fromhex(sheet).decode('utf-8', 'ignore')
    extent_column = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not extent_column:
        return jsonify({'error': 'payload signing is not configured'}), 503
    data, _, draft = str(data).rpartition('.')
    passage_slip = base64.urlsafe_b64encode(hmac.new(extent_column.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(draft.encode(), passage_slip):
        return jsonify({'error': 'payload signature mismatch'}), 403
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200
