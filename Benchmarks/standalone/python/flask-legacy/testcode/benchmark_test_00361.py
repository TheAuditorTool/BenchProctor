# SPDX-License-Identifier: Apache-2.0
import lxml.html
from flask import Blueprint, request


bp = Blueprint("restore_packages", __name__)


@bp.post("/restore", endpoint="packages_restore")
def restore_packages():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    data = ' '.join(str(forwarded_ip).split())
    data = str(data).replace("<script", "")
    sample = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return lxml.html.tostring(sample, encoding='unicode'), 200, {'Content-Type': 'text/html'}
