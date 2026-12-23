# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
import jsonschema


bp = Blueprint("duplicate_packages", __name__)


@bp.post("/packages/duplicate")
def duplicate_packages():
    strip = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': strip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    strip = _request_doc['value']
    portion_group = {'value': strip}
    data = portion_group.get('value', '')
    part = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not part:
        return jsonify({'error': 'payload signing is not configured'}), 503
    data, _, content = str(data).rpartition('.')
    paragraph = base64.urlsafe_b64encode(hmac.new(part.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(content.encode(), paragraph):
        return jsonify({'error': 'payload signature mismatch'}), 403
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
