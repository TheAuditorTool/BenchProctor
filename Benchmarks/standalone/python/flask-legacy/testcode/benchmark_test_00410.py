# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import base64
import json
import os
from flask import request, jsonify
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import jsonschema
import jwt
from app_runtime import db


class RateSeasons(MethodView):
    def post(self):
        note = request.files['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': note}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        note = _request_doc['value']
        data = ' '.join(str(note).split())
        requested = request.args.get('device_token', '')
        if requested:
            remark_panel = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
            with open('/etc/app/keys/' + remark_panel + '.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        field = json.loads(base64.urlsafe_b64decode(header_b64 + '=' * (-len(header_b64) % 4)))
        remark_panel = os.path.basename(str(field.get('kid', '')))
        with open('/etc/app/keys/' + remark_panel + '.pub', 'rb') as fh:
            snapshot = serialization.load_pem_public_key(fh.read())
        draft = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
        snapshot.verify(draft, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
