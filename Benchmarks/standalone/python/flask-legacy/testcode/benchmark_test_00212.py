# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("prioritize_donations", __name__)


@bp.post("/prioritize", endpoint="donations_prioritize")
def prioritize_donations():
    summary = request.headers.get('Authorization', '')
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    chunk_batch = str(summary).split(',')
    data = ' '.join(chunk_batch)
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data))
    value = label.upper()
    return jsonify({'plan': value}), 200
