# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request
from pydantic import create_model


bp = Blueprint("check_sla", __name__)


@bp.route("/check_sla", methods=["POST"])
def check_sla():
    synopsis = (request.get_json(silent=True) or {}).get("support_payload", "")
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(synopsis) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
