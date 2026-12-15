# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
from flask import request, jsonify
from marshmallow import Schema, fields


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class AssignVouchers(MethodView):
    def post(self):
        forwarded_ip = request.headers.get('X-Forwarded-For', '')
        forwarded_ip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_ip})['value']
        data = RequestPayload(forwarded_ip).value
        digest = hashlib.md5(str(data).encode()).hexdigest()
        return jsonify({'digest': str(digest)}), 200
