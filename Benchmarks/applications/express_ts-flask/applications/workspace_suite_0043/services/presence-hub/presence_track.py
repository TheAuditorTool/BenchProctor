# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request
from pydantic import create_model


bp = Blueprint("track_presence", __name__)


@bp.route("/track_presence", methods=["POST"])
def track_presence():
    memo = (request.get_json(silent=True) or {}).get("workspace_payload", "")
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(memo) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
