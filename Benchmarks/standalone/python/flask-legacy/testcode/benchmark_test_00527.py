# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, send_file
from flask import request, jsonify
from flask import session
from app_runtime import db


bp = Blueprint("track_batches", __name__)


@bp.post("/track", endpoint="batches_track")
def track_batches():
    subject = request.files['upload'].read().decode('utf-8', 'ignore')
    data = [item for item in [subject, None] if item is not None][0]
    requested = request.args.get('parent', '')
    if requested:
        remark_leaf = session.get('owned_records') or []
        notice = str(requested).strip()
        if not notice.isdigit() or int(notice) >= len(remark_leaf):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(remark_leaf[int(notice)])
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('parent=' + str(requested),))
    remark_leaf = session.get('owned_records') or []
    notice = str(data).strip()
    if not notice.isdigit() or int(notice) >= len(remark_leaf):
        return jsonify({'error': 'forbidden'}), 403
    data = str(remark_leaf[int(notice)])
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
