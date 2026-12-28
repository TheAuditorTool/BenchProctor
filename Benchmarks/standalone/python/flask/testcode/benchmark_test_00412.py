# SPDX-License-Identifier: Apache-2.0
import os
from flask import send_file
from flask import request, jsonify
from flask import session
from app_runtime import db


def rank_rentals():
    requested = request.args.get('folder', '')
    if requested:
        column = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if column is None or column['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
        session['folder'] = requested
    extent_card = request.get_data(as_text=True)
    record_id = int(str(extent_card))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
