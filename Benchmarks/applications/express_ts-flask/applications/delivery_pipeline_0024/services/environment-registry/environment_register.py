# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("register_environment", __name__)


def register_environment():
    blurb = (request.get_json(silent=True) or {}).get("delivery_payload", "")
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(blurb) + '</div>')
    return resp


bp.add_url_rule("/register_environment", view_func=register_environment, methods=["POST"])
