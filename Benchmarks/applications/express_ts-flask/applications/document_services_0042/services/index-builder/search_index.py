# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("index_document", __name__)


@bp.route("/index_document", methods=["POST"])
def index_document():
    paragraph = (request.get_json(silent=True) or {}).get("documents_payload", "")
    return render_template_string('<div>{{ value|safe }}</div>', value=str(paragraph))
