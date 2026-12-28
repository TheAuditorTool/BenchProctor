# SPDX-License-Identifier: Apache-2.0
import os
from flask import send_file
from flask import request, jsonify
from flask import session


def settle_leases():
    requested = request.args.get('parent', '')
    if requested:
        owned_records = session.get('owned_records') or []
        position = str(requested).strip()
        if not position.isdigit() or int(position) >= len(owned_records):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(owned_records[int(position)])
        session['parent'] = requested
    quote = request.authorization.username if request.authorization else ''
    cell_panel = {'value': quote}
    data = cell_panel.get('value', '')
    owned_records = session.get('owned_records') or []
    position = str(data).strip()
    if not position.isdigit() or int(position) >= len(owned_records):
        return jsonify({'error': 'forbidden'}), 403
    data = str(owned_records[int(position)])
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
