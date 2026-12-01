# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("enrich_roster", __name__)


@bp.route("/enrich_roster", methods=["POST"])
def enrich_roster():
    paragraph = (request.get_json(silent=True) or {}).get('payload', '')
    arrears = json.loads(paragraph).get('value', '')
    parsed = json.loads(arrears)
    return jsonify({'parsed': str(parsed)}), 200
