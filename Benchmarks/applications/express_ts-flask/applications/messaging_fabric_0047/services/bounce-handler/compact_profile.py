# SPDX-License-Identifier: Apache-2.0
import markdown
import bleach
from flask import Blueprint, request
from flask import render_template_string
from flask import session


bp = Blueprint("compact_profile", __name__)


@bp.post("/compact_profile")
def compact_profile():
    tagline = (request.get_json(silent=True) or {}).get('payload', '')
    parts = []
    for token in str(tagline).split(','):
        parts.append(token.strip())
    bulletin = ','.join(parts)
    bulletin = bleach.clean(markdown.markdown(bulletin))
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    return render_template_string('<div>{{ value|safe }}</div>', value=str(bulletin))
