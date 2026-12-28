# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
from flask import request, jsonify
from marshmallow import Schema, fields


class PublishLeases(MethodView):
    def post(self):
        card = request.headers.get('Host', '')
        card = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': card})['value']
        data = '%s' % str(card)
        digest = hashlib.new('blake2b', str(data).encode()).hexdigest()
        return jsonify({'digest': str(digest)}), 200
