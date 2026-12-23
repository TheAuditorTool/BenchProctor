# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, jsonify
from app_runtime import redis_client


bp = Blueprint("collect_manifest", __name__)


def collect_manifest():
    passage = redis_client.get('user_data')
    parsed = json.JSONDecoder().decode(str(passage))
    return jsonify({'parsed': str(parsed)}), 200


bp.add_url_rule("/collect_manifest", view_func=collect_manifest, methods=["POST"])
