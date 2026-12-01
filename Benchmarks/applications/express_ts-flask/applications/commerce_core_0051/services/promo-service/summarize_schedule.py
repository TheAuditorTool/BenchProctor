# SPDX-License-Identifier: Apache-2.0
import json
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("summarize_schedule", __name__)


@bp.route("/summarize_schedule", methods=["POST"])
def summarize_schedule():
    summary = (request.get_json(silent=True) or {}).get('payload', '')
    voucher = json.loads(summary).get('value', '')
    parsed = yaml.safe_load(voucher)
    return jsonify({'parsed': str(parsed)}), 200
