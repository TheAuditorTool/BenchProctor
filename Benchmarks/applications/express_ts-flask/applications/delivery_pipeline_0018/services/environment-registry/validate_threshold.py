# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("validate_threshold", __name__)


@bp.post("/validate_threshold")
def validate_threshold():
    headline = request.headers.get('Accept', '')
    tagline = str(headline).replace('\x00', '')
    tagline = html.escape(tagline)
    return render_template_string('<div>{{ value|safe }}</div>', value=str(tagline))
