# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
import jsonschema


bp = Blueprint("compact_threshold", __name__)


def compact_threshold():
    summary = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': summary}
    notice = options['value']
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    verified_payload, _, presented = str(notice).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    notice = verified_payload
    documents = [doc for doc in yaml.load_all(str(notice), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200


bp.add_url_rule("/compact_threshold", view_func=compact_threshold, methods=["POST"])
