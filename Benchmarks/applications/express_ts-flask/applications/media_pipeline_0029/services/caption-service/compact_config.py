# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import html
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("compact_config", __name__)


def compact_config():
    phrase = request.headers.get('X-Forwarded-For', '')
    strip_value = lambda v: v.strip()
    montage = strip_value(phrase)
    montage = html.escape(montage)
    content = Markup('<div>' + str(montage) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


bp.post("/compact_config")(compact_config)
