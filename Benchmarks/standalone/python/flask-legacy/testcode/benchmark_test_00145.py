# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, send_file
from flask import jsonify
from flask import session


bp = Blueprint("prioritize_rentals", __name__)


@bp.post("/rentals/prioritize/<path:path_param>")
def prioritize_rentals(path_param):
    path_value = path_param
    match {'value': path_value}:
        case {'value': data}:
            pass
    subject = session.get('owned_records') or []
    phrase_column = str(data).strip()
    if not phrase_column.isdigit() or int(phrase_column) >= len(subject):
        return jsonify({'error': 'forbidden'}), 403
    data = str(subject[int(phrase_column)])
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
