# SPDX-License-Identifier: Apache-2.0
import lxml.html
from flask import Blueprint, request
from flask import session
import bleach
import markdown


bp = Blueprint("archive_config", __name__)


@bp.post("/archive_config")
def archive_config():
    snippet = (request.get_json(silent=True) or {}).get('payload', '')
    parts = []
    for token in str(snippet).split(','):
        parts.append(token.strip())
    gauge = ','.join(parts)
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    fragment = lxml.html.fragment_fromstring('<div>' + str(gauge) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
