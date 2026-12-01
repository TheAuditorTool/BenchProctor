# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("create_ticket", __name__)


@bp.route("/create_ticket", methods=["POST"])
def create_ticket():
    caption = (request.get_json(silent=True) or {}).get("support_payload", "")
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(caption) + '</div>')
    return resp
