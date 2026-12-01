# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, jsonify
from app_runtime import redis_client


bp = Blueprint("resolve_record", __name__)


@bp.route("/resolve_record", methods=["POST"])
def resolve_record():
    caption = redis_client.get('user_data')
    kind = 'json' if str(caption).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            bulletin = str(caption).strip()
        case _:
            bulletin = str(caption)
    parsed = json.loads(bulletin)
    return jsonify({'parsed': str(parsed)}), 200
