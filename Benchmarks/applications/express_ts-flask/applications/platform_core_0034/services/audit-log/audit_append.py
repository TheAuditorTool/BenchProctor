# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string
from pydantic import create_model


bp = Blueprint("append_audit", __name__)


@bp.route("/append_audit", methods=["POST"])
def append_audit():
    headline = (request.get_json(silent=True) or {}).get("platform_payload", "")
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    return render_template_string('<div>{{ value|safe }}</div>', value=str(headline))
