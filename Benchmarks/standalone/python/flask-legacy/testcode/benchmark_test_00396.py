# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
import base64
from flask import request, jsonify
from marshmallow import Schema, fields


class ReviewWorkorders(MethodView):
    def post(self):
        auth_header = request.headers.get('Authorization', '')
        auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
        data = base64.b64decode(auth_header).decode('utf-8', 'ignore')
        profile = json.loads(str(data)).get('profile')
        if profile is None:
            return jsonify({'error': 'no profile'}), 400
        name = profile['display_name'].strip()
        return jsonify({'name': name}), 200
