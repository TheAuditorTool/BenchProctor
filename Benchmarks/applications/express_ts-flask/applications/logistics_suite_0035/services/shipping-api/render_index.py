# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
from flask import render_template_string


bp = Blueprint("render_index", __name__)


@bp.post("/render_index")
def render_index():
    phrase = (request.form.getlist('tags') or [''])[0]
    if phrase:
        parcel = phrase
    else:
        parcel = ''
    return Response(render_template_string('<div>{{ value }}</div>', value=str(parcel)), mimetype='text/html')
