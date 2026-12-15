# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string
from pydantic import create_model


bp = Blueprint("quote_price", __name__)


def quote_price():
    caption = (request.get_json(silent=True) or {}).get("orders_payload", "")
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    return render_template_string('<div>{{ value|safe }}</div>', value=str(caption))


bp.post("/quote_price")(quote_price)
