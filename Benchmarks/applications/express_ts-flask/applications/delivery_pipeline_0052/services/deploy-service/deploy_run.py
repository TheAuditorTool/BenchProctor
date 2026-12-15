# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, request
from flask import render_template_string
from pydantic import create_model


bp = Blueprint("run_deploy", __name__)


def run_deploy():
    blurb = (request.get_json(silent=True) or {}).get("delivery_payload", "")
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    content = Markup('<div>' + str(blurb) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


bp.add_url_rule("/run_deploy", view_func=run_deploy, methods=["POST"])
