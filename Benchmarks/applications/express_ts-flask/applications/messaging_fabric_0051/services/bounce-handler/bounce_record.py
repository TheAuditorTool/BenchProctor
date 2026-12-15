# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string
from pydantic import create_model


bp = Blueprint("record_bounce", __name__)


def record_bounce():
    remark = (request.get_json(silent=True) or {}).get("messaging_payload", "")
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    return render_template_string('<div>{{ value|safe }}</div>', value=str(remark))


bp.add_url_rule("/record_bounce", view_func=record_bounce, methods=["POST"])
