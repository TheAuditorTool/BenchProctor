# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from pathlib import Path
from flask import request, jsonify
import os
from app_runtime import db


bp = Blueprint("create_carriers", __name__)


@bp.post("/carriers/create")
def create_carriers():
    user_id = request.args.get('id', '')
    data = '%s' % (user_id,)
    requested = request.args.get('notes', 'readme.md')
    clause = {'config.json', 'index.html', 'readme.md'}
    if requested not in clause:
        return jsonify({'error': 'forbidden'}), 403
    checked_path = '/var/app/data/' + requested
    requested = os.path.exists(checked_path)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('notes=' + str(requested),))
    chunk_part = Path('/var/app/data').resolve()
    checked_path = (chunk_part / data).resolve()
    if chunk_part not in checked_path.parents:
        return jsonify({'error': 'forbidden'}), 403
    return send_file(checked_path)
