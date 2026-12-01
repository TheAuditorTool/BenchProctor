# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("validate_window", __name__)


@bp.route("/validate_window", methods=["POST"])
def validate_window():
    citation = request.headers.get('Authorization', '')
    backorder = '%s' % (citation,)
    parsed = json.JSONDecoder().decode(str(backorder))
    return jsonify({'parsed': str(parsed)}), 200
