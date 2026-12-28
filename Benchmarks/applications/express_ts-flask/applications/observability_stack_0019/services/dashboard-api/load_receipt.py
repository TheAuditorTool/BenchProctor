# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("load_receipt", __name__)


def load_receipt():
    heading = request.cookies.get('session_token', '')
    match {'value': heading}:
        case {'value': cohort}:
            pass
    parsed = json.JSONDecoder().decode(str(cohort))
    return jsonify({'parsed': str(parsed)}), 200


bp.post("/load_receipt")(load_receipt)
