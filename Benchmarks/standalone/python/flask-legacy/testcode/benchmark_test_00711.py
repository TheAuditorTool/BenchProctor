# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from marshmallow import Schema, fields


class ReviewReservations(MethodView):
    def post(self):
        host_value = request.headers.get('Host', '')
        host_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': host_value})['value']
        if host_value:
            data = host_value
        else:
            data = ''
        plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
        label = plan_labels.get(str(data), 'Basic plan')
        value = label.upper()
        return jsonify({'plan': value}), 200
