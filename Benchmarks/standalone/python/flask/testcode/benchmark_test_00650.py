# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify


bp = Blueprint("reschedule_transfers", __name__)


@bp.post("/transfers/reschedule")
def reschedule_transfers():
    paragraph = request.files['upload'].read().decode('utf-8', 'ignore')
    data = ','.join(map(str.strip, str(paragraph).split(',')))
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data))
    value = label.upper()
    return jsonify({'plan': value}), 200
