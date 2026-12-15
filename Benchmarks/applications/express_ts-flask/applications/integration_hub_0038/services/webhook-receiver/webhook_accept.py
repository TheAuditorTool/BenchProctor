# SPDX-License-Identifier: Apache-2.0
import lxml.html
from flask import Blueprint, request


bp = Blueprint("accept_webhook", __name__)


@bp.route("/accept_webhook", methods=["POST"])
def accept_webhook():
    excerpt = (request.get_json(silent=True) or {}).get("integrations_payload", "")
    fragment = lxml.html.fragment_fromstring('<div>' + str(excerpt) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
