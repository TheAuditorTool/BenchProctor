# SPDX-License-Identifier: Apache-2.0
import lxml.html
import markdown
import bleach
from flask import Blueprint, request
from flask import session


bp = Blueprint("reconcile_record", __name__)


def reconcile_record(path_param):
    remark = path_param
    parts = []
    for token in str(remark).split(','):
        parts.append(token.strip())
    montage = ','.join(parts)
    montage = bleach.clean(markdown.markdown(montage))
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    fragment = lxml.html.fragment_fromstring('<div>' + str(montage) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}


bp.post("/reconcile_record/<path:path_param>")(reconcile_record)
