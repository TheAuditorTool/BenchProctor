# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jwt
from marshmallow import Schema, fields


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def pause_expenses():
    accept_value = request.headers.get('Accept', '')
    accept_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': accept_value})['value']
    data = RequestPayload(accept_value).value
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
