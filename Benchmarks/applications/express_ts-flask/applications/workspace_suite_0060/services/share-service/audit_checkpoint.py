# SPDX-License-Identifier: Apache-2.0
import lxml.html
import markdown
import bleach
from flask import Blueprint, request
from flask import session


bp = Blueprint("audit_checkpoint", __name__)


@bp.post("/audit_checkpoint")
def audit_checkpoint():
    remark = request.headers.get('User-Agent', '')
    caption = bleach.clean(markdown.markdown(remark))
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    fragment = lxml.html.fragment_fromstring('<div>' + str(caption) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
