# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import bleach
from flask import request
from flask import session
from marshmallow import Schema, fields


bp = Blueprint("prune_report", __name__)


@bp.post("/prune_report")
def prune_report():
    note = request.authorization.username if request.authorization else ''
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    dossier, _sep, _rest = str(note).partition('\x00')
    dossier = bleach.clean(dossier)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(dossier) + '</div>')
    return resp
