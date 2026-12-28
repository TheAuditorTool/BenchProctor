# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from marshmallow import Schema, fields


class DetailLeads(MethodView):
    def post(self):
        caption = request.headers.get('Authorization', '')
        caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
        block_piece = str(caption).split(',')
        data = ' '.join(block_piece)
        plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
        label = plan_labels.get(str(data))
        if label is None:
            return jsonify({'error': 'unknown plan'}), 404
        value = label.upper()
        return jsonify({'plan': value}), 200
