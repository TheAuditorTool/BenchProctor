# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, jsonify
from app_runtime import redis_client


bp = Blueprint("render_wallet", __name__)


def render_wallet():
    headline = redis_client.get('user_data')
    ledger = f'{headline!s}'
    parsed = json.loads(ledger)
    return jsonify({'parsed': str(parsed)}), 200


bp.add_url_rule("/render_wallet", view_func=render_wallet, methods=["POST"])
