# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import base64
import json
import os
from flask import request, jsonify
import jsonschema
import jwt
from app_runtime import db


class RescheduleTransfers(MethodView):
    def post(self):
        draft = request.files['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': draft}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        draft = _request_doc['value']
        data = ' '.join(str(draft).split())
        requested = request.args.get('device_token', '')
        if requested:
            draft_batch = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
            with open('/etc/app/keys/' + draft_batch + '.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
