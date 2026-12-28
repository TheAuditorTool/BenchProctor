# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import markdown
import bleach
from flask import Blueprint, request
from flask import render_template_string
from flask import session
from pydantic import create_model


bp = Blueprint("format_header", __name__)


def format_header():
    phrase = request.headers.get('X-Forwarded-Host', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    phrase = bleach.clean(markdown.markdown(phrase))
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    content = Markup('<div>' + str(phrase) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


bp.add_url_rule("/format_header", view_func=format_header, methods=["POST"])
