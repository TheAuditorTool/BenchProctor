# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("archive_grants", __name__)


@bp.post("/archive", endpoint="grants_archive")
def archive_grants():
    referer_value = request.headers.get('Referer', '')
    row = []
    for notice_part in str(referer_value).split(','):
        row.append(notice_part.strip())
    data = ','.join(row)
    profile = json.loads(str(data)).get('profile') or {'display_name': ''}
    name = profile['display_name'].strip()
    return jsonify({'name': name}), 200
