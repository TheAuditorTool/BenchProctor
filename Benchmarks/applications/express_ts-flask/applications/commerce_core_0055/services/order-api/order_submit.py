# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string
from pydantic import create_model


bp = Blueprint("place_order", __name__)


@bp.route("/place_order", methods=["POST"])
def place_order():
    memo = (request.get_json(silent=True) or {}).get("orders_payload", "")
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    return render_template_string('<div>{{ value|safe }}</div>', value=str(memo))
