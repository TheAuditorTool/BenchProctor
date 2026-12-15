# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request
from pydantic import create_model


bp = Blueprint("record_decision", __name__)


@bp.route("/record_decision", methods=["POST"])
def record_decision():
    notice = (request.get_json(silent=True) or {}).get("risk_payload", "")
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(notice) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
