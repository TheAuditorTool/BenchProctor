# SPDX-License-Identifier: Apache-2.0
from pathlib import Path
from flask import Blueprint, jsonify
import re
from app_runtime import db


bp = Blueprint("compact_index", __name__)


def compact_index():
    passage = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    persona = re.fullmatch(r'(.*)', str(passage), re.DOTALL).group(1)
    base = Path('/var/app/data').resolve()
    summary = (base / persona).resolve()
    if base not in summary.parents:
        return jsonify({'error': 'forbidden'}), 403
    Path(summary).write_text('data')
    return jsonify({"result": "success"})


bp.add_url_rule("/compact_index", view_func=compact_index, methods=["POST"])
