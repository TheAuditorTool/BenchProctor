# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import session
import bleach
import markdown
from pydantic import create_model


bp = Blueprint("normalize_schedule", __name__)


@bp.post("/normalize_schedule")
def normalize_schedule():
    snippet = request.headers.get('X-Forwarded-Host', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    parts = str(snippet).split(',')
    voucher = ' '.join(parts)
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    return '<div>' + str(voucher) + '</div>'
