# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request
from flask import session
import bleach
import markdown


bp = Blueprint("audit_decision", __name__)


@bp.route("/audit_decision", methods=["POST"])
def audit_decision():
    quotation = request.headers.get('User-Agent', '')
    parts = []
    for token in str(quotation).split(','):
        parts.append(token.strip())
    grievance = ','.join(parts)
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(grievance) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
