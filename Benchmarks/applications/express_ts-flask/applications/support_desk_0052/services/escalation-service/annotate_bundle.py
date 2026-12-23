# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import markdown
import bleach
from flask import Blueprint, request
from flask import render_template_string
from flask import session


bp = Blueprint("annotate_bundle", __name__)


@bp.route("/annotate_bundle", methods=["POST"])
def annotate_bundle():
    blurb = request.headers.get('User-Agent', '')
    inquiry = blurb if blurb else 'default'
    inquiry = bleach.clean(markdown.markdown(inquiry))
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    content = Markup('<div>' + str(inquiry) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
