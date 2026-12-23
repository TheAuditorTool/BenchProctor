# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify


bp = Blueprint("create_seasons", __name__)


@bp.post("/seasons/create")
def create_seasons():
    paragraph = request.files['upload'].read().decode('utf-8', 'ignore')
    data = ','.join(map(str.strip, str(paragraph).split(',')))
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data))
    if label is not None:
        value = label.upper()
        return jsonify({'plan': value}), 200
    else:
        return jsonify({'error': 'unknown plan'}), 404
    return jsonify({"result": "success"})
