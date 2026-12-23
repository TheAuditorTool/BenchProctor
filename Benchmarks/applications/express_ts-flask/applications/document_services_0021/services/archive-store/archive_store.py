# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from flask import render_template_string


bp = Blueprint("store_archive", __name__)


@bp.post("/store_archive")
def store_archive():
    passage = (request.get_json(silent=True) or {}).get("documents_payload", "")
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", passage):
        return jsonify({'error': 'forbidden'}), 400
    return render_template_string('<div>{{ value|safe }}</div>', value=str(passage))
