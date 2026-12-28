# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from app_runtime import db


bp = Blueprint("reassign_segments", __name__)


@bp.post("/segments/reassign/<path:path_param>")
def reassign_segments(path_param):
    field = path_param
    if field:
        data = field
    else:
        data = ''
    requested = request.args.get('scope', 'own')
    if requested == 'all' and session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    session['scope'] = requested
    portion_slip = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(portion_slip) if portion_slip else None}), 200
