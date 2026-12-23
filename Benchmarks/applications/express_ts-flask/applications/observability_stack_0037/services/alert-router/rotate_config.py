# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import bleach
from flask import request
from flask import session


bp = Blueprint("rotate_config", __name__)


@bp.post("/rotate_config")
def rotate_config():
    snippet = request.headers.get('Accept', '')
    parts = str(snippet).split(',')
    gauge = ' '.join(parts)
    gauge = bleach.clean(gauge)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(gauge) + '</div>')
    return resp
