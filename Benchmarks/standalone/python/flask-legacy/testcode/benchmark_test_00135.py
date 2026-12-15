# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
from marshmallow import Schema, fields


class RateParcels(MethodView):
    def post(self):
        cookie_value = request.cookies.get('session_token', '')
        cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
        data = '%s' % (cookie_value,)
        profile = json.loads(str(data)).get('profile')
        name = profile['display_name'].strip()
        return jsonify({'name': name}), 200
