# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request
from pydantic import create_model


bp = Blueprint("request_approval", __name__)


@bp.route("/request_approval", methods=["POST"])
def request_approval():
    remark = (request.get_json(silent=True) or {}).get("delivery_payload", "")
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(remark) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
