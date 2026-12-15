# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, request
from flask import render_template_string
from pydantic import create_model


bp = Blueprint("review_editorial", __name__)


def review_editorial():
    wording = (request.get_json(silent=True) or {}).get("publishing_payload", "")
    wording = create_model('_RequestModel', value=(str | None, None))(value=wording).value
    content = Markup('<div>' + str(wording) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


bp.add_url_rule("/review_editorial", view_func=review_editorial, methods=["POST"])
