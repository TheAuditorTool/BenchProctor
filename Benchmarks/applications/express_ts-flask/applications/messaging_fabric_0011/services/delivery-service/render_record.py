# SPDX-License-Identifier: Apache-2.0
from pathlib import Path
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("render_record", __name__)


@bp.post("/render_record")
def render_record():
    headline = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    match {'value': headline}:
        case {'value': bulletin}:
            pass
    base = Path('/var/app/data').resolve()
    excerpt = (base / bulletin).resolve()
    if base not in excerpt.parents:
        return jsonify({'error': 'forbidden'}), 403
    Path(excerpt).write_text('data')
    return jsonify({"result": "success"})
