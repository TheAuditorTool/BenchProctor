# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("validate_summary", __name__)


@bp.route("/validate_summary", methods=["POST"])
def validate_summary():
    subtitle = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    reader = make_reader(subtitle)
    handshake = reader()
    parsed = json.JSONDecoder().decode(str(handshake))
    return jsonify({'parsed': str(parsed)}), 200
