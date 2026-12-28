# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("summarize_visits", __name__)


@bp.post("/summarize", endpoint="visits_summarize")
def summarize_visits():
    record = request.headers.get('Accept', '')
    if record:
        data = record
    else:
        data = ''
    requested = request.args.get('manifest', 'config.json')
    section_column = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(section_column, requested))
    if not checked_path.startswith(section_column + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    requested = os.path.exists(checked_path)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('manifest=' + str(requested),))
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return content
