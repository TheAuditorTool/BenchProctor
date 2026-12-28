# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("create_ticket", __name__)


def create_ticket():
    phrase = (request.get_json(silent=True) or {}).get("support_payload", "")
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(phrase) + '</div>')
    return resp


bp.post("/create_ticket")(create_ticket)
