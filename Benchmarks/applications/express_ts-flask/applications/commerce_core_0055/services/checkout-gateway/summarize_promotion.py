# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json


bp = Blueprint("summarize_promotion", __name__)


@bp.route("/summarize_promotion", methods=["POST"])
def summarize_promotion():
    transcript = request.headers.get('X-Custom-Header', '')
    backorder = transcript if transcript else 'default'
    parsed = json.loads(backorder)
    return jsonify({'parsed': str(parsed)}), 200
