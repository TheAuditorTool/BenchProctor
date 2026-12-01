# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("archive_batch", __name__)


@bp.route("/archive_batch", methods=["POST"])
def archive_batch():
    excerpt = (request.get_json(silent=True) or {}).get('payload', '')
    def normalize(value):
        return value.strip()
    persona = normalize(excerpt)
    handshake = html.escape(persona)
    return render_template_string('<div>{{ value|safe }}</div>', value=str(handshake))
