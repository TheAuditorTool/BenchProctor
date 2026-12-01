# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("verify_digest", __name__)


@bp.route("/verify_digest", methods=["POST"])
def verify_digest():
    headline = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    verdict = json.loads(headline).get('value', '')
    parsed = json.loads(verdict)
    return jsonify({'parsed': str(parsed)}), 200
