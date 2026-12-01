# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("annotate_policy", __name__)


@bp.route("/annotate_policy", methods=["POST"])
def annotate_policy():
    note = request.get_data(as_text=True)
    parts = []
    for token in str(note).split(','):
        parts.append(token.strip())
    footnote = ','.join(parts)
    parsed = json.JSONDecoder().decode(str(footnote))
    return jsonify({'parsed': str(parsed)}), 200
