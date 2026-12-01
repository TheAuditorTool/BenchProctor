# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pathlib import Path


bp = Blueprint("prune_profile", __name__)


@bp.route("/prune_profile", methods=["POST"])
def prune_profile():
    blurb = request.headers.get('X-Custom-Header', '')
    parts = []
    for token in str(blurb).split(','):
        parts.append(token.strip())
    inquiry = ','.join(parts)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if inquiry not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    grievance = '/var/app/data/' + inquiry
    Path(grievance).write_text('data')
    return jsonify({"result": "success"})
