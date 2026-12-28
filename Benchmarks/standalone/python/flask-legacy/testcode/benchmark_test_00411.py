# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string
from pydantic import create_model


bp = Blueprint("settle_addresses", __name__)


@bp.post("/settle", endpoint="addresses_settle")
def settle_addresses():
    user_id = request.args.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    if user_id:
        data = user_id
    else:
        data = ''
    data = str(data).replace("<script", "")
    return render_template_string('<div>{{ value|safe }}</div>', value=str(data))
