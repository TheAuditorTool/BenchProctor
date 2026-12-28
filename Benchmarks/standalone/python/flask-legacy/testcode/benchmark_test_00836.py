# SPDX-License-Identifier: Apache-2.0
import bleach
from flask import Blueprint, request
from flask import render_template_string
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("merge_donations", __name__)


@bp.post("/merge", endpoint="donations_merge")
def merge_donations():
    piece = request.headers.get('Authorization', '')
    piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': piece})['value']
    if piece:
        data = piece
    else:
        data = ''
    requested = request.args.get('bio', '')
    if requested:
        requested = bleach.clean(requested)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('bio=' + str(requested),))
    return render_template_string('<div>{{ value|safe }}</div>', value=str(data))
