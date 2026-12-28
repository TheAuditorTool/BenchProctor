# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import os
import hashlib
import hmac
import base64
import pickle
from app_runtime import redis_client


bp = Blueprint("merge_threshold", __name__)


def merge_threshold():
    remark = redis_client.get('user_data')
    restock = ','.join(map(str.strip, str(remark).split(',')))
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    restock, _, presented = str(restock).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), restock.encode(), hashlib.sha256).digest())
    if not restock or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    pickle.loads(base64.b64decode(restock))
    return jsonify({"result": "success"})


bp.add_url_rule("/merge_threshold", view_func=merge_threshold, methods=["POST"])
