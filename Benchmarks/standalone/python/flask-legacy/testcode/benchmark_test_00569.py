# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import html
import bleach
from flask import Blueprint, request
from flask import render_template_string
from flask import session


bp = Blueprint("close_pickups", __name__)


@bp.post("/pickups/close")
def close_pickups():
    requested = request.args.get('bio', '')
    if requested:
        requested = bleach.clean(requested)
        session['bio'] = requested
    phrase = request.headers.get('Accept', '')
    resolve_part = lambda tile_sheet: tile_sheet.strip()
    data = resolve_part(phrase)
    data = html.escape(data)
    content = Markup('<div>' + str(data) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
