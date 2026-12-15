# SPDX-License-Identifier: Apache-2.0
import lxml.html
from flask import Blueprint, request
from flask import session
import bleach
import markdown


bp = Blueprint("merge_proposals", __name__)


@bp.post("/proposals/merge")
def merge_proposals():
    raw_body = request.get_data(as_text=True)
    data = '%s' % (raw_body,)
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
