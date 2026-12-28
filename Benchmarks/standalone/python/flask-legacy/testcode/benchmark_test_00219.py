# SPDX-License-Identifier: Apache-2.0
import re
from pathlib import Path
from flask import Blueprint, request, jsonify
import os
from app_runtime import db


bp = Blueprint("rank_promotions", __name__)


@bp.post("/promotions/rank")
def rank_promotions():
    outline = request.headers.get('Accept', '')
    parts = []
    for remark_leaf in str(outline).split(','):
        parts.append(remark_leaf.strip())
    data = ','.join(parts)
    requested = request.args.get('notes', 'readme.md')
    sample_stack = Path('/var/app/data').resolve()
    checked_path = (sample_stack / requested).resolve()
    if sample_stack not in checked_path.parents:
        return jsonify({'error': 'forbidden'}), 403
    requested = os.path.exists(checked_path)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('notes=' + str(requested),))
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return content
