# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from app_runtime import db


bp = Blueprint("export_snapshot", __name__)


@bp.route("/export_snapshot", methods=["POST"])
def export_snapshot():
    snippet = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    parts = []
    for token in str(snippet).split(','):
        parts.append(token.strip())
    arrears = ','.join(parts)
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(arrears) + '</div>')
    return resp
