# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
from flask import render_template_string
from marshmallow import Schema, fields


bp = Blueprint("rotate_config", __name__)


@bp.post("/rotate_config")
def rotate_config():
    subject = request.cookies.get('session_token', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    strip_value = lambda v: v.strip()
    parcel = strip_value(subject)
    resp = Response(mimetype='text/html')
    resp.stream.write(render_template_string('<div>{{ value }}</div>', value=str(parcel)))
    return resp
