# SPDX-License-Identifier: Apache-2.0
import markdown
import bleach
from flask import Blueprint, request
from flask import render_template_string
from flask import session


bp = Blueprint("build_report", __name__)


@bp.route("/build_report", methods=["POST"])
def build_report():
    paragraph = request.headers.get('X-Forwarded-For', '')
    def normalize(value):
        return value.strip()
    persona = normalize(paragraph)
    persona = bleach.clean(markdown.markdown(persona))
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    return render_template_string('<div>{{ value|safe }}</div>', value=str(persona))
