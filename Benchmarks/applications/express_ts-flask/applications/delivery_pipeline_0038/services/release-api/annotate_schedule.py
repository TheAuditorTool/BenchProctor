# SPDX-License-Identifier: Apache-2.0
import base64
from flask import Blueprint, jsonify
import os
import hashlib
import hmac
import pickle
from app_runtime import db


bp = Blueprint("annotate_schedule", __name__)


def annotate_schedule():
    heading = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    transcript = base64.b64decode(heading).decode('utf-8', 'ignore')
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    transcript, _, presented = str(transcript).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), transcript.encode(), hashlib.sha256).digest())
    if not transcript or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    pickle.loads(base64.b64decode(transcript))
    return jsonify({"result": "success"})


bp.add_url_rule("/annotate_schedule", view_func=annotate_schedule, methods=["POST"])
