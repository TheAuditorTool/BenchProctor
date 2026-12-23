# SPDX-License-Identifier: Apache-2.0
import lxml.html
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("archive_config", __name__)


@bp.post("/archive_config")
def archive_config():
    summary = request.headers.get('X-Forwarded-For', '')
    bulletin = ' '.join(str(summary).split())
    fragment = lxml.html.fragment_fromstring(render_template_string('<div>{{ value }}</div>', value=str(bulletin)), create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
