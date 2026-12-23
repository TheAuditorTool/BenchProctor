# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import jsonify
from marshmallow import Schema, fields


class ReviewBenefits(MethodView):
    def post(self, path_param):
        card = path_param
        card = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': card})['value']
        match {'value': card}:
            case {'value': data}:
                pass
        plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
        label = plan_labels.get(str(data), 'Basic plan')
        value = label.upper()
        return jsonify({'plan': value}), 200
