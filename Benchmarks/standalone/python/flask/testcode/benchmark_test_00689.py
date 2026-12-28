# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request, jsonify
import re
from app_runtime import db


bp = Blueprint("rank_carts", __name__)


@bp.post("/carts/rank")
def rank_carts():
    requested = request.args.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('direction=' + str(requested),))
    subject = request.headers.get('X-Custom-Header', '')
    data = str(subject).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    element_entry = io.StringIO()
    element_entry.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return element_entry.getvalue(), 200, {'Content-Type': 'text/html'}
