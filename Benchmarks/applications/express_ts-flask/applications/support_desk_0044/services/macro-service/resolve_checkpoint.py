# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("resolve_checkpoint", __name__)


@bp.route("/resolve_checkpoint", methods=["POST"])
def resolve_checkpoint():
    citation = request.headers.get('Origin', '')
    try:
        grievance = json.loads(citation).get('value', citation)
    except (json.JSONDecodeError, AttributeError):
        grievance = citation
    parsed = json.JSONDecoder().decode(str(grievance))
    return jsonify({'parsed': str(parsed)}), 200
