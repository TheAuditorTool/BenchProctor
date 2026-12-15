# SPDX-License-Identifier: Apache-2.0
import lxml.html
import markdown
import bleach
from flask import Blueprint, request
from flask import session


bp = Blueprint("prioritize_installments", __name__)


@bp.post("/prioritize", endpoint="installments_prioritize")
def prioritize_installments():
    ua_value = request.headers.get('User-Agent', '')
    parts = []
    for token in str(ua_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    processed = bleach.clean(markdown.markdown(data))
    fragment = lxml.html.fragment_fromstring('<div>' + str(processed) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
