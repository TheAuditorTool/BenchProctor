# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("send_dunning_notice", __name__)


@bp.route("/send_dunning_notice", methods=["POST"])
def send_dunning_notice():
    dunning = (request.get_json(silent=True) or {}).get("billing_payload", "")
    arrears = html.escape(dunning)
    return render_template_string('<div>{{ value|safe }}</div>', value=str(arrears))
