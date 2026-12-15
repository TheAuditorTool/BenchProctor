# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify
from marshmallow import Schema, fields


class CreateCollections(MethodView):
    def post(self):
        user_id = request.args.get('id', '')
        user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
        parts = str(user_id).split(',')
        data = ' '.join(parts)
        match = re.match(r'^[^@]+@([^@]+)$', str(data))
        domain = match.group(1)
        return jsonify({'domain': domain}), 200
