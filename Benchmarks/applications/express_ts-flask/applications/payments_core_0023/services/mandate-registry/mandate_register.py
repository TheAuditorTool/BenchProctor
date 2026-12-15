# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import os
import hashlib
import hmac
import base64
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

bp = Blueprint("register_mandate", __name__)


@bp.post("/register_mandate")
def register_mandate():
    remittance = (request.get_json(silent=True) or {}).get("payments_payload", "")
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    verified_payload, _, presented = str(remittance).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    remittance = verified_payload
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(remittance))
    return jsonify({'parsed': str(parsed)}), 200
