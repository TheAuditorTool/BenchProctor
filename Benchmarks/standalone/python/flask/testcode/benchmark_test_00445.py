# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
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

class RateWarehouses(MethodView):
    def post(self):
        forwarded_ip = request.headers.get('X-Forwarded-For', '')
        forwarded_ip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_ip})['value']
        kind = 'json' if str(forwarded_ip).lstrip().startswith('{') else 'text'
        match kind:
            case 'json':
                data = str(forwarded_ip).strip()
            case _:
                data = str(forwarded_ip)
        payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
        if not payload_key:
            return jsonify({'error': 'payload signing is not configured'}), 503
        verified_payload, _, presented = str(data).rpartition('.')
        expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
        if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
            return jsonify({'error': 'payload signature mismatch'}), 403
        data = verified_payload
        parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(data))
        return jsonify({'parsed': str(parsed)}), 200
