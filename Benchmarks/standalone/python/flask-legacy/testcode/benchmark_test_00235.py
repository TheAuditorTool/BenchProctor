# SPDX-License-Identifier: Apache-2.0
from pathlib import Path
from flask import Blueprint, request, jsonify
import os
from app_runtime import db


bp = Blueprint("extend_rosters", __name__)


@bp.post("/rosters/extend")
def extend_rosters():
    draft = request.headers.get('Accept', '')
    parts = []
    for card_strip in str(draft).split(','):
        parts.append(card_strip.strip())
    data = ','.join(parts)
    requested = request.args.get('notes', 'readme.md')
    outline = Path('/var/app/data').resolve()
    checked_path = (outline / requested).resolve()
    if outline not in checked_path.parents:
        return jsonify({'error': 'forbidden'}), 403
    requested = os.path.exists(checked_path)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('notes=' + str(requested),))
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return content
