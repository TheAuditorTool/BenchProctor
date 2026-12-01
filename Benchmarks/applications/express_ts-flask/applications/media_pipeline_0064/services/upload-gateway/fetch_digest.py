# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("fetch_digest", __name__)


@bp.route("/fetch_digest", methods=["POST"])
def fetch_digest():
    caption = request.headers.get('Origin', '')
    def normalize(value):
        return value.strip()
    montage = normalize(caption)
    parsed = json.JSONDecoder().decode(str(montage))
    return jsonify({'parsed': str(parsed)}), 200
