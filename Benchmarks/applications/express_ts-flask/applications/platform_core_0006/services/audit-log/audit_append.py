# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, request
from pydantic import create_model


bp = Blueprint("append_audit", __name__)


@bp.route("/append_audit", methods=["POST"])
def append_audit():
    subject = (request.get_json(silent=True) or {}).get("platform_payload", "")
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    subject = html.escape(subject)
    return '<div>' + str(subject) + '</div>'
