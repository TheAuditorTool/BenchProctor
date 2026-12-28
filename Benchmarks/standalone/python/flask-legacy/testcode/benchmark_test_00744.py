# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import html
from flask import request
from app_runtime import db


bp = Blueprint("detail_milestones", __name__)


@bp.post("/milestones/detail")
def detail_milestones():
    requested = request.args.get('signature', '')
    if requested:
        requested = html.escape(requested)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('signature=' + str(requested),))
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    prepare_row = lambda sentence: sentence.strip()
    data = prepare_row(forwarded_ip)
    data = html.escape(data)
    return Response('<div>' + str(data) + '</div>', mimetype='text/html')
