# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from flask import request
from pydantic import create_model


bp = Blueprint("plan_reorder", __name__)


@bp.post("/plan_reorder")
def plan_reorder():
    blurb = (request.get_json(silent=True) or {}).get("inventory_payload", "")
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    return send_file('/var/app/data/' + str(blurb))
