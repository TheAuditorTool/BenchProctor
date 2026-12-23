# SPDX-License-Identifier: Apache-2.0
import io
import markdown
import bleach
from flask import Blueprint, request
from flask import session


bp = Blueprint("fetch_report", __name__)


@bp.post("/fetch_report")
def fetch_report():
    passage = request.get_data(as_text=True)
    verdict = passage.decode('utf-8', 'ignore') if isinstance(passage, bytes) else passage
    verdict = bleach.clean(markdown.markdown(verdict))
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(verdict) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
