# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import jwt
from dataclasses import dataclass
from flask import request, jsonify


@dataclass
class LogbookCard:
    payload: str
    content_type: str = 'text/plain'

class ResumeTerms(MethodView):
    def post(self):
        host_value = request.headers.get('Host', '')
        row = LogbookCard(payload=host_value)
        data = row.payload
        token = jwt.decode_complete(str(data), options={'verify_signature': False})
        claims = token['payload']
        return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
