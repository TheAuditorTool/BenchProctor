# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("compact_summary", __name__)


def compact_summary():
    passage = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    def normalize(value):
        return value.strip()
    persona = normalize(passage)
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', persona)
    return jsonify({"result": "success"})


bp.add_url_rule("/compact_summary", view_func=compact_summary, methods=["POST"])
