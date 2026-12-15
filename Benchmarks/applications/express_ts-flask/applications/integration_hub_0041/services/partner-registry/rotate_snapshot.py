# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, request
from flask import render_template_string
from marshmallow import Schema, fields


bp = Blueprint("rotate_snapshot", __name__)


@bp.post("/rotate_snapshot")
def rotate_snapshot():
    synopsis = request.cookies.get('session_token', '')
    synopsis = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': synopsis})['value']
    strip_value = lambda v: v.strip()
    handshake = strip_value(synopsis)
    content = Markup('<div>' + str(handshake) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
