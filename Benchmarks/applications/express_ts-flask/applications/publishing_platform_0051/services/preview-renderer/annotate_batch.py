# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("annotate_batch", __name__)


def annotate_batch():
    note = request.cookies.get('session_token', '')
    try:
        byline = json.loads(note).get('value', note)
    except (json.JSONDecodeError, AttributeError):
        byline = note
    parsed = json.JSONDecoder().decode(str(byline))
    return jsonify({'parsed': str(parsed)}), 200


bp.post("/annotate_batch")(annotate_batch)
