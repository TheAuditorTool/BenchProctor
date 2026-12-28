# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, request
from flask import render_template_string
from pydantic import create_model


bp = Blueprint("credit_wallet", __name__)


@bp.post("/credit_wallet")
def credit_wallet():
    ledger = (request.get_json(silent=True) or {}).get("payments_payload", "")
    ledger = create_model('_RequestModel', value=(str | None, None))(value=ledger).value
    content = Markup('<div>' + str(ledger) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
