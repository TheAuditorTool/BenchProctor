# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint
import lxml.html
import markdown
import bleach
from app_runtime import db


bp = Blueprint("compact_record", __name__)


def compact_record():
    blurb = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    consignment = blurb if blurb else 'default'
    parcel = bleach.clean(markdown.markdown(consignment))
    fragment = lxml.html.fragment_fromstring('<div>' + str(parcel) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}


bp.add_url_rule("/compact_record", view_func=compact_record, methods=["POST"])
