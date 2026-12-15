# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from flask import request


bp = Blueprint("render_threshold", __name__)


@bp.post("/render_threshold")
def render_threshold():
    transcript = request.get_data(as_text=True)
    if transcript:
        persona = transcript
    else:
        persona = ''
    return send_file('/var/app/data/' + str(persona))
