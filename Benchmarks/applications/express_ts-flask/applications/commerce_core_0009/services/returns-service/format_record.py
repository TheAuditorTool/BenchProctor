# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
import pickle
from pydantic import create_model


bp = Blueprint("format_record", __name__)


def format_record():
    paragraph = request.form.get('field', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    match {'value': paragraph}:
        case {'value': backorder}:
            pass
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    backorder, _, presented = str(backorder).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), backorder.encode(), hashlib.sha256).digest())
    if not backorder or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    pickle.loads(base64.b64decode(backorder))
    return jsonify({"result": "success"})


bp.post("/format_record")(format_record)
