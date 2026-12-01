# SPDX-License-Identifier: Apache-2.0
from pathlib import Path
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("render_config", __name__)


@bp.route("/render_config", methods=["POST"])
def render_config():
    snippet = db.fetch_one('SELECT name FROM users LIMIT 1')
    if snippet:
        parcel = snippet
    else:
        parcel = ''
    base = Path('/var/app/data').resolve()
    candidate = (base / parcel).resolve()
    if base not in candidate.parents and candidate != base:
        return jsonify({'error': 'forbidden'}), 403
    consignment = str(candidate)
    with open(consignment, 'r') as fh:
        content = fh.read()
    return content
