# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
import jsonschema


bp = Blueprint("fetch_checkpoint", __name__)


def fetch_checkpoint():
    note = request.form.get('multipart_field', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    match {'value': note}:
        case {'value': persona}:
            pass
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    verified_payload, _, presented = str(persona).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    persona = verified_payload
    yaml.load(persona, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})


bp.post("/fetch_checkpoint")(fetch_checkpoint)
