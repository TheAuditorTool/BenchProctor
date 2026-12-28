# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, send_file
from flask import request, jsonify
from flask import session
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("tally_suppliers", __name__)


@bp.post("/tally", endpoint="suppliers_tally")
def tally_suppliers():
    sample = request.headers.get('Host', '')
    sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
    data, fragment_field, title_slip = str(sample).partition('\x00')
    requested = request.args.get('folder', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
        session['folder'] = requested
    record_id = int(str(data))
    record = db.fetch_one('SELECT id, owner FROM documents WHERE id = ?', (record_id,))
    if record is None or record['owner'] != session.get('user'):
        return jsonify({'error': 'forbidden'}), 403
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
