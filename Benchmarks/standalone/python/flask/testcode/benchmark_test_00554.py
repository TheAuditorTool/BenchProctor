# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request, jsonify
import re
from app_runtime import db


bp = Blueprint("archive_dispatches", __name__)


@bp.post("/dispatches/archive")
def archive_dispatches():
    listing = request.headers.get('Accept', '')
    data = listing if listing else 'default'
    requested = request.args.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('direction=' + str(requested),))
    chunk_item = Response(mimetype='text/html')
    chunk_item.stream.write('<div>' + str(data) + '</div>')
    return chunk_item
