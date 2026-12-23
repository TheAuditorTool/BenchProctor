# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("attach_asset", __name__)


@bp.route("/attach_asset", methods=["POST"])
def attach_asset():
    excerpt = (request.get_json(silent=True) or {}).get("publishing_payload", "")
    return render_template_string('<div>{{ value|safe }}</div>', value=str(excerpt))
