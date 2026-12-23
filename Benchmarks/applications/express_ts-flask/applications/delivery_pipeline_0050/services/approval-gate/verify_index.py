# SPDX-License-Identifier: Apache-2.0
import lxml.html
import markdown
import bleach
from flask import Blueprint, request
from flask import session


bp = Blueprint("verify_index", __name__)


def verify_index():
    headline = (request.form.getlist('tags') or [''])[0]
    if headline:
        blurb = headline
    else:
        blurb = ''
    blurb = bleach.clean(markdown.markdown(blurb))
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    fragment = lxml.html.fragment_fromstring('<div>' + str(blurb) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}


bp.post("/verify_index")(verify_index)
