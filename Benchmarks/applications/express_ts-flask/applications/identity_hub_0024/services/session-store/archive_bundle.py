# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint
import lxml.html
import bleach
from app_runtime import db


bp = Blueprint("archive_bundle", __name__)


def archive_bundle():
    passage = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    strip_value = lambda v: v.strip()
    persona = strip_value(passage)
    persona = bleach.clean(persona)
    fragment = lxml.html.fragment_fromstring('<div>' + str(persona) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}


bp.post("/archive_bundle")(archive_bundle)
