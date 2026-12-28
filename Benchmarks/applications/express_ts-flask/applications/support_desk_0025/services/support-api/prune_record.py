# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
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

bp = Blueprint("prune_record", __name__)


def prune_record():
    heading = request.headers.get('Referer', '')
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    grievance = ' '.join(str(heading).split())
    payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not payload_key:
        return jsonify({'error': 'payload signing is not configured'}), 503
    grievance, _, presented = str(grievance).rpartition('.')
    expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), grievance.encode(), hashlib.sha256).digest())
    if not grievance or not hmac.compare_digest(presented.encode(), expected):
        return jsonify({'error': 'payload signature mismatch'}), 403
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(grievance))
    return jsonify({'parsed': str(parsed)}), 200


bp.post("/prune_record")(prune_record)
