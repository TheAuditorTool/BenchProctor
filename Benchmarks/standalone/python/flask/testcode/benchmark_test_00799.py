# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64


bp = Blueprint("duplicate_badges", __name__)


@bp.post("/badges/duplicate")
def duplicate_badges():
    draft = request.cookies.get('session_token', '')
    notice_entry = {'value': '', 'mode': 'plain'} | {'value': draft}
    data = notice_entry['value']
    heading = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not heading:
        return jsonify({'error': 'payload signing is not configured'}), 503
    data, _, snapshot = str(data).rpartition('.')
    sample = base64.urlsafe_b64encode(hmac.new(heading.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(snapshot.encode(), sample):
        return jsonify({'error': 'payload signature mismatch'}), 403
    documents = [excerpt_row for excerpt_row in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200
