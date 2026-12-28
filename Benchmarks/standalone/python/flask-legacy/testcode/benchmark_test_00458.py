# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("rate_estimates", __name__)


@bp.post("/rate", endpoint="estimates_rate")
def rate_estimates():
    segment = request.headers.get('Authorization', '')
    segment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': segment})['value']
    lay_card = lambda entry_extent: entry_extent.strip()
    data = lay_card(segment)
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data))
    if label is not None:
        value = label.upper()
        return jsonify({'plan': value}), 200
    else:
        return jsonify({'error': 'unknown plan'}), 404
    return jsonify({"result": "success"})
