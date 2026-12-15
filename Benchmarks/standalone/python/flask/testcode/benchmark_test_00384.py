# SPDX-License-Identifier: Apache-2.0
import lxml.html
import markdown
import bleach
from flask import Blueprint, request
from flask import session


bp = Blueprint("reopen_campaigns", __name__)


@bp.post("/reopen", endpoint="campaigns_reopen")
def reopen_campaigns():
    header_value = request.headers.get('X-Custom-Header', '')
    parts = []
    for token in str(header_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    processed = bleach.clean(markdown.markdown(data))
    fragment = lxml.html.fragment_fromstring('<div>' + str(processed) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
