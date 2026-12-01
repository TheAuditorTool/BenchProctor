# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request


bp = Blueprint("request_approval", __name__)


@bp.route("/request_approval", methods=["POST"])
def request_approval():
    blurb = (request.get_json(silent=True) or {}).get("delivery_payload", "")
    return '<div>' + str(blurb) + '</div>'
