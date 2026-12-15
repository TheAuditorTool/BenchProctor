# SPDX-License-Identifier: Apache-2.0
from pathlib import Path
from flask import Blueprint, request, jsonify


bp = Blueprint("fetch_manifest", __name__)


@bp.post("/fetch_manifest")
def fetch_manifest():
    subtitle = request.headers.get('Authorization', '')
    strip_value = lambda v: v.strip()
    persona = strip_value(subtitle)
    base = Path('/var/app/data').resolve()
    candidate = (base / persona).resolve()
    if base not in candidate.parents and candidate != base:
        return jsonify({'error': 'forbidden'}), 403
    excerpt = str(candidate)
    Path(excerpt).write_text('data')
    return jsonify({"result": "success"})
