# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("rate_prices", __name__)


@bp.post("/rate", endpoint="prices_rate")
def rate_prices():
    user_id = request.args.get('id', '')
    user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
    extent = {'value': user_id}
    data = extent.get('value', '')
    extent_column = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    sample = extent_column.get(str(data), 'Basic plan')
    value = sample.upper()
    return jsonify({'plan': value}), 200
