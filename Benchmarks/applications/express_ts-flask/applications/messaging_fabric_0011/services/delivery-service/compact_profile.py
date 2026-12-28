# SPDX-License-Identifier: Apache-2.0
import lxml.html
from flask import Blueprint, request


bp = Blueprint("compact_profile", __name__)


@bp.post("/compact_profile")
def compact_profile():
    headline = (request.get_json(silent=True) or {}).get('payload', '')
    strip_value = lambda v: v.strip()
    bulletin = strip_value(headline)
    fragment = lxml.html.fragment_fromstring('<div>' + str(bulletin) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
