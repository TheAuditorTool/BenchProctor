# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("resolve_digest", __name__)


@bp.route("/resolve_digest", methods=["POST"])
def resolve_digest():
    snippet = request.headers.get('User-Agent', '')
    parts = str(snippet).split(',')
    parcel = ' '.join(parts)
    parsed = json.JSONDecoder().decode(str(parcel))
    return jsonify({'parsed': str(parsed)}), 200
