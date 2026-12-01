# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("queue_retry", __name__)


@bp.route("/queue_retry", methods=["POST"])
def queue_retry():
    transcript = (request.get_json(silent=True) or {}).get("integrations_payload", "")
    return render_template_string('<div>{{ value|safe }}</div>', value=str(transcript))
