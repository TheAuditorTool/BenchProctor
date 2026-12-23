# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import base64
import json
import os
from flask import request, jsonify
import re
import jwt
from marshmallow import Schema, fields
from app_runtime import db


class SuspendCarts(MethodView):
    def post(self):
        requested = request.args.get('consent', '')
        if requested:
            kid = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
            with open('/etc/app/keys/' + kid + '.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('consent=' + str(requested),))
        column = request.headers.get('Referer', '')
        column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': column})['value']
        data = re.fullmatch(r'(.*)', str(column), re.DOTALL).group(1)
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
