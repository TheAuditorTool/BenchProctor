# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("render_thumbnail", __name__)


@bp.route("/render_thumbnail", methods=["POST"])
def render_thumbnail():
    quotation = (request.get_json(silent=True) or {}).get("media_payload", "")
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(quotation) + '</div>')
    return resp
