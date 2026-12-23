# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pathlib import Path


bp = Blueprint("fetch_revision", __name__)


@bp.post("/fetch_revision")
def fetch_revision():
    subject = request.headers.get('Accept', '')
    parts = []
    for token in str(subject).split(','):
        parts.append(token.strip())
    byline = ','.join(parts)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if byline not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    addendum = '/var/app/data/' + byline
    Path(addendum).write_text('data')
    return jsonify({"result": "success"})
