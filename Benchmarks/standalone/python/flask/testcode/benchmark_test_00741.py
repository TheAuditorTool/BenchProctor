# SPDX-License-Identifier: Apache-2.0
import lxml.html
from flask import Blueprint, request


bp = Blueprint("list_workorders", __name__)


@bp.post("/workorders/list")
def list_workorders():
    paragraph = request.headers.get('X-Forwarded-For', '')
    data = paragraph if paragraph else 'default'
    data = str(data).replace("<script", "")
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
