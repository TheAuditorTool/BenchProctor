# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from Crypto.Hash import SHA256
from Crypto.Hash import HMAC
import os
from flask import request, jsonify
from marshmallow import Schema, fields
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class MergePurchases(MethodView):
    def post(self):
        ua_value = request.headers.get('User-Agent', '')
        ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
        _request_value.set(ua_value)
        data = _request_value.get()
        digest = HMAC.new(os.environ['DIGEST_KEY'].encode(), msg=str(data).encode(), digestmod=SHA256).hexdigest()
        return jsonify({'digest': str(digest)}), 200
