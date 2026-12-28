# SPDX-License-Identifier: Apache-2.0
import lxml.html
import markdown
import bleach
from flask import Blueprint, request


bp = Blueprint("publish_artifact", __name__)


@bp.post("/publish_artifact")
def publish_artifact():
    heading = (request.get_json(silent=True) or {}).get("delivery_payload", "")
    heading = bleach.clean(markdown.markdown(heading))
    fragment = lxml.html.fragment_fromstring('<div>' + str(heading) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
