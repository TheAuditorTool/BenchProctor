# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
from flask import request, jsonify
from marshmallow import Schema, fields


class PriceVendors(MethodView):
    def post(self):
        forwarded_ip = request.headers.get('X-Forwarded-For', '')
        forwarded_ip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_ip})['value']
        data = str(forwarded_ip).replace('\x00', '')
        digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
        return jsonify({'digest': str(digest)}), 200
