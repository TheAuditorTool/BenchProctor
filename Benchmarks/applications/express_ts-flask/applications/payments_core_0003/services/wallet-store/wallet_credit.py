# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("credit_wallet", __name__)


def credit_wallet():
    disbursement = (request.get_json(silent=True) or {}).get("payments_payload", "")
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(disbursement) + '</div>')
    return resp


bp.post("/credit_wallet")(credit_wallet)
