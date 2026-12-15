# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from marshmallow import Schema, fields


class RescheduleListings(MethodView):
    def post(self):
        auth_header = request.headers.get('Authorization', '')
        auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
        parts = str(auth_header).split(',')
        data = ' '.join(parts)
        plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
        label = plan_labels.get(str(data), 'Basic plan')
        value = label.upper()
        return jsonify({'plan': value}), 200
