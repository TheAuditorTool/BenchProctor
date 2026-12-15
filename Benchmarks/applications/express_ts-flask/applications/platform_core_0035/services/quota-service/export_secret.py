# SPDX-License-Identifier: Apache-2.0
import markdown
import bleach
from flask import Blueprint, render_template_string
from app_runtime import db


bp = Blueprint("export_secret", __name__)


def export_secret():
    subject = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    strip_value = lambda v: v.strip()
    persona = strip_value(subject)
    handshake = bleach.clean(markdown.markdown(persona))
    return render_template_string('<div>{{ value|safe }}</div>', value=str(handshake))


bp.add_url_rule("/export_secret", view_func=export_secret, methods=["POST"])
