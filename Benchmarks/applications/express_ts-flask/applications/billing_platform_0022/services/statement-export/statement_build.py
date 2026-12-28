# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, request
from flask import render_template_string
from pydantic import create_model


bp = Blueprint("build_statement", __name__)


@bp.post("/build_statement")
def build_statement():
    dunning = (request.get_json(silent=True) or {}).get("billing_payload", "")
    dunning = create_model('_RequestModel', value=(str | None, None))(value=dunning).value
    content = Markup('<div>' + str(dunning) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
