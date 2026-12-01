# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, jsonify
from app_runtime import redis_client


bp = Blueprint("format_record", __name__)


@bp.route("/format_record", methods=["POST"])
def format_record():
    caption = redis_client.get('user_data')
    kind = 'json' if str(caption).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            remittance = str(caption).strip()
        case _:
            remittance = str(caption)
    parsed = yaml.safe_load(remittance)
    return jsonify({'parsed': str(parsed)}), 200
