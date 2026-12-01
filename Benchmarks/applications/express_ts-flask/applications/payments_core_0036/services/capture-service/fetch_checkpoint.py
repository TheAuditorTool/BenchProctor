# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import json
from app_runtime import redis_client


bp = Blueprint("fetch_checkpoint", __name__)


@bp.route("/fetch_checkpoint", methods=["POST"])
def fetch_checkpoint():
    tagline = redis_client.get('user_data')
    ledger = '%s' % (tagline,)
    parsed = json.loads(ledger)
    return jsonify({'parsed': str(parsed)}), 200
