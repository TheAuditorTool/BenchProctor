# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("format_header", __name__)


@bp.post("/format_header")
def format_header():
    summary = request.headers.get('Referer', '')
    if summary:
        bulletin = summary
    else:
        bulletin = ''
    content = Markup('<div>' + str(bulletin) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
