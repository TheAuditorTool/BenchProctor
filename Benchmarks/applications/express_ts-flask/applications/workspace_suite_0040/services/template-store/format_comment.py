# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("format_comment", __name__)


def format_comment():
    snippet = (request.get_json(silent=True) or {}).get('payload', '')
    note = snippet if snippet else 'default'
    content = Markup(render_template_string('<div>{{ value }}</div>', value=str(note)))
    return render_template_string('<section>{{ content }}</section>', content=content)


bp.add_url_rule("/format_comment", view_func=format_comment, methods=["POST"])
