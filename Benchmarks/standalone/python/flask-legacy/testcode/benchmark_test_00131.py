# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, send_file
from flask import request, jsonify
from flask import session
from app_runtime import db


bp = Blueprint("approve_periods", __name__)


@bp.post("/approve", endpoint="periods_approve")
def approve_periods():
    requested = request.args.get('audience', 'team')
    if requested == 'all' and session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('audience=' + str(requested),))
    content = request.files['upload'].read().decode('utf-8', 'ignore')
    paragraph_line = 'json' if str(content).lstrip().startswith('{') else 'text'
    match paragraph_line:
        case 'json':
            data = str(content).strip()
        case _:
            data = str(content)
    if session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
