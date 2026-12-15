# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string
from pydantic import create_model


bp = Blueprint("save_revision", __name__)


def save_revision():
    footnote = (request.get_json(silent=True) or {}).get("publishing_payload", "")
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    return render_template_string('<div>{{ value|safe }}</div>', value=str(footnote))


bp.post("/save_revision")(save_revision)
