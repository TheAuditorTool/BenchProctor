# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("fetch_bundle", __name__)


@bp.route("/fetch_bundle", methods=["POST"])
def fetch_bundle():
    subtitle = request.cookies.get('session_token', '')
    return render_template_string('<div>{{ value|safe }}</div>', value=str(subtitle))
