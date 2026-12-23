# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import markdown
import bleach
from flask import Blueprint, request
from flask import render_template_string
from flask import session


bp = Blueprint("build_schedule", __name__)


def build_schedule():
    synopsis = request.headers.get('Referer', '')
    if synopsis:
        handshake = synopsis
    else:
        handshake = ''
    handshake = bleach.clean(markdown.markdown(handshake))
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    content = Markup('<div>' + str(handshake) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


bp.add_url_rule("/build_schedule", view_func=build_schedule, methods=["POST"])
