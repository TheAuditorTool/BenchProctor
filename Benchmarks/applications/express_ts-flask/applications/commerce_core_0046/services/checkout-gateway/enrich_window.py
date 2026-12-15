# SPDX-License-Identifier: Apache-2.0
import lxml.html
import markdown
import bleach
from flask import Blueprint, request
from flask import session
from pydantic import create_model


bp = Blueprint("enrich_window", __name__)


@bp.route("/enrich_window", methods=["POST"])
def enrich_window():
    transcript = request.headers.get('X-Forwarded-Host', '')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    strip_value = lambda v: v.strip()
    voucher = strip_value(transcript)
    backorder = bleach.clean(markdown.markdown(voucher))
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    fragment = lxml.html.fragment_fromstring('<div>' + str(backorder) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
