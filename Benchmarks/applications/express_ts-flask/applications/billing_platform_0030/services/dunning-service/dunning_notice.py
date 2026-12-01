# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("send_dunning_notice", __name__)


@bp.route("/send_dunning_notice", methods=["POST"])
def send_dunning_notice():
    dunning = (request.get_json(silent=True) or {}).get("billing_payload", "")
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(dunning) + '</div>')
    return resp
