# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("annotate_profile", __name__)


@bp.route("/annotate_profile", methods=["POST"])
def annotate_profile():
    summary = request.headers.get('X-Forwarded-For', '')
    remittance = summary if summary else 'default'
    parsed = json.JSONDecoder().decode(str(remittance))
    return jsonify({'parsed': str(parsed)}), 200
