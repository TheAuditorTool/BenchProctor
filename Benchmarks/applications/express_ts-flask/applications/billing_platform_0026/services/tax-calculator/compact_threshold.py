# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint
import lxml.html
import markdown
import bleach
from app_runtime import db


bp = Blueprint("compact_threshold", __name__)


def compact_threshold():
    subtitle = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    parts = str(subtitle).split(',')
    remittance = ' '.join(parts)
    remittance = bleach.clean(markdown.markdown(remittance))
    fragment = lxml.html.fragment_fromstring('<div>' + str(remittance) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}


bp.post("/compact_threshold")(compact_threshold)
