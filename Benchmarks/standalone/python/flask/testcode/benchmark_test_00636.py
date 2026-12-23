# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("reserve_loans", __name__)


@bp.post("/reserve", endpoint="loans_reserve")
def reserve_loans():
    summary = request.headers.get('Origin', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    data, element_item, passage = str(summary).partition('\x00')
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data))
    value = label.upper()
    return jsonify({'plan': value}), 200
