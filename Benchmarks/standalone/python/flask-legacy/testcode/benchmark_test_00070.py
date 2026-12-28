# SPDX-License-Identifier: Apache-2.0
import html
import bleach
from flask import Blueprint, request
from flask import render_template_string
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("pause_seasons", __name__)


@bp.post("/pause", endpoint="seasons_pause")
def pause_seasons():
    sample = request.headers.get('Authorization', '')
    sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
    if sample:
        data = sample
    else:
        data = ''
    requested = request.args.get('bio', '')
    if requested:
        requested = bleach.clean(requested)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('bio=' + str(requested),))
    data = html.escape(data)
    return render_template_string('<div>{{ value|safe }}</div>', value=str(data))
