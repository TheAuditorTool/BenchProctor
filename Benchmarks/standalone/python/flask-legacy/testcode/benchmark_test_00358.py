# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import hmac
import os
from flask import request, jsonify
from marshmallow import Schema, fields


class RescheduleCarriers(MethodView):
    def post(self):
        accept_value = request.headers.get('Accept', '')
        accept_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': accept_value})['value']
        kind = 'json' if str(accept_value).lstrip().startswith('{') else 'text'
        match kind:
            case 'json':
                data = str(accept_value).strip()
            case _:
                data = str(accept_value)
        digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
        return jsonify({'digest': str(digest)}), 200
