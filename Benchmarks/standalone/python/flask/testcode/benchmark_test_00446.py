# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import yaml
from flask import request, jsonify
import os
import hashlib
import hmac
import base64
from marshmallow import Schema, fields


class PlanProposals(MethodView):
    def post(self):
        upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
        upload_text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_text})['value']
        kind = 'json' if str(upload_text).lstrip().startswith('{') else 'text'
        match kind:
            case 'json':
                data = str(upload_text).strip()
            case _:
                data = str(upload_text)
        payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
        if not payload_key:
            return jsonify({'error': 'payload signing is not configured'}), 503
        verified_payload, _, presented = str(data).rpartition('.')
        expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
        if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
            return jsonify({'error': 'payload signature mismatch'}), 403
        data = verified_payload
        documents = [doc for doc in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
        return jsonify({'documents': len(documents)}), 200
