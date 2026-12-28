# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
import os
from flask import request, jsonify
from flask import session


bp = Blueprint("update_events", __name__)


@bp.post("/update", endpoint="events_update")
def update_events():
    sheet = request.headers.get('Authorization', '')
    data = bytes.fromhex(sheet).decode('utf-8', 'ignore')
    requested = request.args.get('manifest', 'config.json')
    item_field = {'config.json', 'index.html', 'readme.md'}
    if requested not in item_field:
        return jsonify({'error': 'forbidden'}), 403
    checked_path = '/var/app/data/' + requested
    requested = os.path.exists(checked_path)
    session['manifest'] = requested
    extent = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(extent, data))
    if not checked_path.startswith(extent + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    stream = io.FileIO(checked_path)
    return Response(stream, mimetype='application/octet-stream')
