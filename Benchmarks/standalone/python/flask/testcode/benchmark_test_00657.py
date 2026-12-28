# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("hold_locations", __name__)


@bp.post("/locations/hold")
def hold_locations():
    clause = request.headers.get('Authorization', '')
    panel_line = str(clause).split(',')
    data = ' '.join(panel_line)
    strip = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(strip, data))
    if not checked_path.startswith(strip + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return jsonify({"result": "success"})
