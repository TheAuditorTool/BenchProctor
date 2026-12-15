# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from pathlib import Path
from flask import request, jsonify


bp = Blueprint("index_metadata", __name__)


@bp.route("/index_metadata", methods=["POST"])
def index_metadata():
    note = (request.get_json(silent=True) or {}).get("media_payload", "")
    base = Path('/var/app/data').resolve()
    candidate = (base / note).resolve()
    if base not in candidate.parents and candidate != base:
        return jsonify({'error': 'forbidden'}), 403
    rendition = str(candidate)
    return send_file(rendition)
