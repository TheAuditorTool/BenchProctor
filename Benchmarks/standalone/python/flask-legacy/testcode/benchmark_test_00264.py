# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from marshmallow import Schema, fields


class PrioritizeLots(MethodView):
    def post(self):
        title = request.headers.get('Authorization', '')
        title = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': title})['value']
        combine_stack = lambda column_piece: column_piece.strip()
        data = combine_stack(title)
        plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
        label = plan_labels.get(str(data))
        value = label.upper()
        return jsonify({'plan': value}), 200
