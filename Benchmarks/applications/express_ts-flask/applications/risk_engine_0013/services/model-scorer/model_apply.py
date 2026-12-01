# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("apply_model", __name__)


@bp.route("/apply_model", methods=["POST"])
def apply_model():
    caption = (request.get_json(silent=True) or {}).get("risk_payload", "")
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(caption) + '</div>')
    return resp
