# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
from flask import render_template_string


bp = Blueprint("resolve_record", __name__)


@bp.route("/resolve_record", methods=["POST"])
def resolve_record():
    heading = request.headers.get('Referer', '')
    def normalize(value):
        return value.strip()
    handshake = normalize(heading)
    resp = Response(mimetype='text/html')
    resp.stream.write(render_template_string('<div>{{ value }}</div>', value=str(handshake)))
    return resp
