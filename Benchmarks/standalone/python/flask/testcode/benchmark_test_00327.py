# SPDX-License-Identifier: Apache-2.0
import bleach
from flask import Blueprint, request
from flask import session
from marshmallow import Schema, fields


bp = Blueprint("archive_timesheets", __name__)


@bp.post("/timesheets/archive")
def archive_timesheets():
    requested = request.args.get('bio', '')
    if requested:
        requested = bleach.clean(requested)
        session['bio'] = requested
    row = request.files['upload'].read().decode('utf-8', 'ignore')
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    def normalize(value):
        return value.strip()
    data = normalize(row)
    return '<div>' + str(data) + '</div>'
