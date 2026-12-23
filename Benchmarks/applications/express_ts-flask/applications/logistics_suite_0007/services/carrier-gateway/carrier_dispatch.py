# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request


bp = Blueprint("dispatch_carrier", __name__)


@bp.post("/dispatch_carrier")
def dispatch_carrier():
    blurb = (request.get_json(silent=True) or {}).get("shipping_payload", "")
    return '<div>' + str(blurb) + '</div>'
