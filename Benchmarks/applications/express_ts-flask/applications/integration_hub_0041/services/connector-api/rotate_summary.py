# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("rotate_summary", __name__)


def rotate_summary():
    synopsis = request.get_data(as_text=True)
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    kind = 'json' if str(synopsis).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            handshake = str(synopsis).strip()
        case _:
            handshake = str(synopsis)
    documents = [json.loads(line) for line in str(handshake).splitlines() if line.strip()]
    return jsonify({'documents': len(documents)}), 200


bp.add_url_rule("/rotate_summary", view_func=rotate_summary, methods=["POST"])
