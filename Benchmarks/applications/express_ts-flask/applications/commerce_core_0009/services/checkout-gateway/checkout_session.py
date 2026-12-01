# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("start_checkout", __name__)


@bp.route("/start_checkout", methods=["POST"])
def start_checkout():
    excerpt = (request.get_json(silent=True) or {}).get("orders_payload", "")
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(excerpt) + '</div>')
    return resp
