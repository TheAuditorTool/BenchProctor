# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
import pickle


bp = Blueprint("summarize_threshold", __name__)


@bp.route("/summarize_threshold", methods=["POST"])
def summarize_threshold():
    notice = request.headers.get('Host', '')
    strip_value = lambda v: v.strip()
    gauge = strip_value(notice)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    verified_payload, _, presented = str(gauge).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    gauge = verified_payload
    pickle.loads(base64.b64decode(gauge))
    return jsonify({"result": "success"})
