# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("cut_release", __name__)


@bp.route("/cut_release", methods=["POST"])
def cut_release():
    heading = (request.get_json(silent=True) or {}).get("delivery_payload", "")
    return render_template_string('<div>{{ value|safe }}</div>', value=str(heading))
