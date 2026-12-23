# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, send_file
from flask import request, jsonify
from flask import session
from app_runtime import db


bp = Blueprint("submit_agreements", __name__)


@bp.post("/submit", endpoint="agreements_submit")
def submit_agreements():
    summary = request.files['upload'].read().decode('utf-8', 'ignore')
    data = [item for item in [summary, None] if item is not None][0]
    requested = request.args.get('parent', '')
    if requested:
        slot_tile = session.get('owned_records') or []
        block = str(requested).strip()
        if not block.isdigit() or int(block) >= len(slot_tile):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(slot_tile[int(block)])
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('parent=' + str(requested),))
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
