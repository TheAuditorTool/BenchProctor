# SPDX-License-Identifier: Apache-2.0
from flask import jsonify
from marshmallow import Schema, fields


def approve_receipts(path_param):
    topic = path_param
    topic = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic})['value']
    match {'value': topic}:
        case {'value': data}:
            pass
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data))
    value = label.upper()
    return jsonify({'plan': value}), 200


def init_app(app):
    app.add_url_rule("/receipts/approve/<path:path_param>", view_func=approve_receipts, methods=["POST"])
