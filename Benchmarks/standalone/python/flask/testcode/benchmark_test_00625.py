# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from dataclasses import dataclass
from flask import request, jsonify


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("merge_locations", __name__)


@bp.post("/merge", endpoint="locations_merge")
def merge_locations():
    auth_header = request.headers.get('Authorization', '')
    form = FormData(payload=auth_header)
    data = form.payload
    allowed = {'config.json', 'index.html', 'readme.md'}
    if data not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    checked_path = '/var/app/data/' + data
    return send_file(checked_path)
