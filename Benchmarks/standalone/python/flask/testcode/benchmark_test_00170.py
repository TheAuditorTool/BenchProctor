# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("review_prescriptions", __name__)


@bp.post("/prescriptions/review")
def review_prescriptions():
    clause = request.headers.get('Accept', '')
    if clause:
        data = clause
    else:
        data = ''
    requested = request.args.get('manifest', 'config.json')
    text_entry = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(text_entry, requested))
    if not checked_path.startswith(text_entry + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    requested = os.path.exists(checked_path)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('manifest=' + str(requested),))
    strip_card = {'config.json', 'index.html', 'readme.md'}
    if data not in strip_card:
        return jsonify({'error': 'forbidden'}), 403
    checked_path = '/var/app/data/' + data
    with open(checked_path, 'r') as fh:
        content = fh.read()
    return content
