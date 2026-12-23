# SPDX-License-Identifier: Apache-2.0
import json
import yaml
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
import jsonschema


bp = Blueprint("summarize_label", __name__)


@bp.route("/summarize_label", methods=["POST"])
def summarize_label():
    excerpt = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    consignment = json.loads(excerpt).get('value', '')
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    consignment, _, presented = str(consignment).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), consignment.encode(), hashlib.sha256).digest())
    if not consignment or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    yaml.load(consignment, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
