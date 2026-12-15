# SPDX-License-Identifier: Apache-2.0
import lxml.html
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("archive_bundle", __name__)


def archive_bundle():
    heading = request.headers.get('X-Forwarded-For', '')
    def normalize(value):
        return value.strip()
    parcel = normalize(heading)
    fragment = lxml.html.fragment_fromstring(render_template_string('<div>{{ value }}</div>', value=str(parcel)), create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}


bp.post("/archive_bundle")(archive_bundle)
