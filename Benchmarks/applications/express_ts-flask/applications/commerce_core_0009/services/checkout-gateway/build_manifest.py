# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("build_manifest", __name__)


@bp.route("/build_manifest", methods=["POST"])
def build_manifest():
    paragraph = request.get_data(as_text=True)
    backorder = paragraph.decode('utf-8', 'ignore') if isinstance(paragraph, bytes) else paragraph
    parsed = json.JSONDecoder().decode(str(backorder))
    return jsonify({'parsed': str(parsed)}), 200
