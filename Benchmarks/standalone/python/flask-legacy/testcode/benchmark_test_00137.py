# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, send_file
from flask import jsonify


bp = Blueprint("tally_transfers", __name__)


@bp.post("/transfers/tally/<path:path_param>")
def tally_transfers(path_param):
    path_value = path_param
    match {'value': path_value}:
        case {'value': data}:
            pass
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
