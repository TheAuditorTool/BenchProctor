# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("validate_window", __name__)


@bp.route("/validate_window", methods=["POST"])
def validate_window():
    caption = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    gauge = str(caption).replace('\x00', '')
    parsed = yaml.safe_load(gauge)
    return jsonify({'parsed': str(parsed)}), 200
