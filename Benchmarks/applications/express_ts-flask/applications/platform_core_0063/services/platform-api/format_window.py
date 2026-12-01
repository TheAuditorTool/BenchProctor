# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("format_window", __name__)


@bp.route("/format_window", methods=["POST"])
def format_window():
    subtitle = request.headers.get('User-Agent', '')
    kind = 'json' if str(subtitle).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            persona = str(subtitle).strip()
        case _:
            persona = str(subtitle)
    parsed = yaml.safe_load(persona)
    return jsonify({'parsed': str(parsed)}), 200
