# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("prioritize_rewards", __name__)


@bp.post("/rewards/prioritize")
def prioritize_rewards():
    upload_name = request.files['upload'].filename
    parsed = yaml.safe_load(upload_name)
    return jsonify({'parsed': str(parsed)}), 200
