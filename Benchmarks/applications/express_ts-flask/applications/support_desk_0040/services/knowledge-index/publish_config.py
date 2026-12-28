# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
from markupsafe import Markup
import markdown
import bleach
from flask import Blueprint, request
from flask import render_template_string
from flask import session
from pydantic import create_model


bp = Blueprint("publish_config", __name__)


@bp.route("/publish_config", methods=["POST"])
def publish_config():
    wording = request.args.get('id', '')
    wording = create_model('_RequestModel', value=(str | None, None))(value=wording).value
    grievance = unquote(wording)
    grievance = bleach.clean(markdown.markdown(grievance))
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    content = Markup('<div>' + str(grievance) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
