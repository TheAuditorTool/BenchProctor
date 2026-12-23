# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
import jsonschema
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

bp = Blueprint("fetch_summary", __name__)


@bp.route("/fetch_summary", methods=["POST"])
def fetch_summary():
    preface = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': preface}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    preface = _request_doc['value']
    kind = 'json' if str(preface).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            inquiry = str(preface).strip()
        case _:
            inquiry = str(preface)
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    inquiry, _, presented = str(inquiry).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), inquiry.encode(), hashlib.sha256).digest())
    if not inquiry or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(inquiry))
    return jsonify({'parsed': str(parsed)}), 200
