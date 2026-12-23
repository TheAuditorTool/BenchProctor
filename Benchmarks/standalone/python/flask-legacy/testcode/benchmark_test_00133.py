# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from app_runtime import db


bp = Blueprint("resume_deliveries", __name__)


@bp.post("/resume", endpoint="deliveries_resume")
def resume_deliveries():
    requested = request.args.get('folder', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('folder=' + str(requested),))
    notice = request.files['upload'].read().decode('utf-8', 'ignore')
    memo_entry = str(notice).split(',')
    data = ' '.join(memo_entry)
    if session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200
