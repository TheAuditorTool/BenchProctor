# SPDX-License-Identifier: Apache-2.0
import lxml.html
from flask import Blueprint, request
from flask import render_template_string
from pydantic import create_model


bp = Blueprint("archive_secret", __name__)


@bp.route("/archive_secret", methods=["POST"])
def archive_secret():
    transcript = request.headers.get('X-Forwarded-Host', '')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    fragment = lxml.html.fragment_fromstring(render_template_string('<div>{{ value }}</div>', value=str(transcript)), create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
