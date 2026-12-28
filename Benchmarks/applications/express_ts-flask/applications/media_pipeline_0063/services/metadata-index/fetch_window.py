# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from pathlib import Path


bp = Blueprint("fetch_window", __name__)


@bp.post("/fetch_window")
def fetch_window():
    snippet = request.headers.get('Referer', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    def normalize(value):
        return value.strip()
    montage = normalize(snippet)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if montage not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    rendition = '/var/app/data/' + montage
    Path(rendition).write_text('data')
    return jsonify({"result": "success"})
