# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, jsonify
import os
import hashlib
import hmac
import base64
from marshmallow import Schema, fields
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

bp = Blueprint("verify_index", __name__)


def verify_index(path_param):
    transcript = path_param
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    if transcript:
        bulletin = transcript
    else:
        bulletin = ''
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    verified_payload, _, presented = str(bulletin).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
    if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    bulletin = verified_payload
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(bulletin))
    return jsonify({'parsed': str(parsed)}), 200


bp.post("/verify_index/<path:path_param>")(verify_index)
