# SPDX-License-Identifier: Apache-2.0
import lxml.html
from flask import Blueprint, request


bp = Blueprint("update_profile", __name__)


def update_profile():
    phrase = (request.get_json(silent=True) or {}).get("identity_payload", "")
    fragment = lxml.html.fragment_fromstring('<div>' + str(phrase) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}


bp.add_url_rule("/update_profile", view_func=update_profile, methods=["POST"])
