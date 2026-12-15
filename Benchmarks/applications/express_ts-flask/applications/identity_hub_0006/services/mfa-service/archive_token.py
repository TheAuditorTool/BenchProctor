# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("archive_token", __name__)


def archive_token():
    excerpt = request.get_data(as_text=True)
    if excerpt:
        persona = excerpt
    else:
        persona = ''
    parsed = json.loads(persona)
    return jsonify({'parsed': str(parsed)}), 200


bp.post("/archive_token")(archive_token)
