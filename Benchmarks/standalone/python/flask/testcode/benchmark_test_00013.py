# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
from marshmallow import Schema, fields


def merge_purchases():
    accept_value = request.headers.get('Accept', '')
    accept_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': accept_value})['value']
    data = f'{accept_value!s}'
    settings = json.loads(str(data))
    tier = settings.get('plan', 'basic')
    return jsonify({'plan': str(tier)}), 200


def init_app(app):
    app.add_url_rule("/purchases/merge", view_func=merge_purchases, methods=["POST"])
