# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
from marshmallow import Schema, fields


class RateWishlists(MethodView):
    def post(self):
        summary = request.args.get('id', '')
        summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
        try:
            data = json.loads(summary).get('value', summary)
        except (json.JSONDecodeError, AttributeError):
            data = summary
        profile = json.loads(str(data)).get('profile')
        name = profile['display_name'].strip()
        return jsonify({'name': name}), 200
