# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
from flask import render_template_string


bp = Blueprint("enrich_roster", __name__)


@bp.route("/enrich_roster", methods=["POST"])
def enrich_roster():
    subtitle = request.form.get('field', '')
    strip_value = lambda v: v.strip()
    handshake = strip_value(subtitle)
    resp = Response(mimetype='text/html')
    resp.stream.write(render_template_string('<div>{{ value }}</div>', value=str(handshake)))
    return resp
