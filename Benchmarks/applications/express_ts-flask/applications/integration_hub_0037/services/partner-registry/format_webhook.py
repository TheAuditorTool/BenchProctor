# SPDX-License-Identifier: Apache-2.0
import markdown
import bleach
from flask import Blueprint, request
from flask import render_template_string
from flask import session


bp = Blueprint("format_webhook", __name__)


def format_webhook():
    heading = (request.get_json(silent=True) or {}).get('payload', '')
    parts = str(heading).split(',')
    handshake = ' '.join(parts)
    handshake = bleach.clean(markdown.markdown(handshake))
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    return render_template_string('<div>{{ value|safe }}</div>', value=str(handshake))


bp.add_url_rule("/format_webhook", view_func=format_webhook, methods=["POST"])
