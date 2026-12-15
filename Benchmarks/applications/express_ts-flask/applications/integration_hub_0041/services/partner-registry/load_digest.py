# SPDX-License-Identifier: Apache-2.0
import io
import bleach
from flask import Blueprint, request
from flask import session
from marshmallow import Schema, fields


bp = Blueprint("load_digest", __name__)


@bp.post("/load_digest")
def load_digest():
    synopsis = request.authorization.username if request.authorization else ''
    synopsis = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': synopsis})['value']
    handshake = str(synopsis).replace('\x00', '')
    note = bleach.clean(handshake)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(note) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
