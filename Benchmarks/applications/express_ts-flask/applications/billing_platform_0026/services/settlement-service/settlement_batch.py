# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request


bp = Blueprint("run_settlement", __name__)


@bp.route("/run_settlement", methods=["POST"])
def run_settlement():
    dunning = (request.get_json(silent=True) or {}).get("billing_payload", "")
    with open('/var/app/data/' + str(dunning), 'r') as fh:
        content = fh.read()
    return content
