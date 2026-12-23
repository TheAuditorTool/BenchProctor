# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify
from flask import session
import re


bp = Blueprint("track_deliveries", __name__)


@bp.post("/track", endpoint="deliveries_track")
def track_deliveries():
    requested = request.args.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    session['sort'] = requested
    row = request.get_data(as_text=True)
    clause_unit = {'value': row}
    data = clause_unit.get('value', '')
    snapshot = {'config.json', 'index.html', 'readme.md'}
    if data not in snapshot:
        return jsonify({'error': 'forbidden'}), 403
    checked_path = '/var/app/data/' + data
    shutil.copy(checked_path, '/var/app/exports/')
    return jsonify({"result": "success"})
