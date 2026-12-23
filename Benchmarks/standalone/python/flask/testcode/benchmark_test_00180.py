# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import re
from flask import request, jsonify
from app_runtime import db


bp = Blueprint("price_segments", __name__)


@bp.post("/price", endpoint="segments_price")
def price_segments():
    element = request.args.get('id', '')
    data = [item for item in [element, None] if item is not None][0]
    requested = request.args.get('theme', 'light')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('theme=' + str(requested),))
    chunk_part = str(data)
    if chunk_part[:1] in ('=', '+', '-', '@', '\t', '\r'):
        chunk_part = "'" + chunk_part
    return Response('name,status\r\n"' + chunk_part.replace('"', '""') + '",active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
