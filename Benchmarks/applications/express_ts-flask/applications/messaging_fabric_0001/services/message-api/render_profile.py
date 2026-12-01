# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pathlib import Path


bp = Blueprint("render_profile", __name__)


@bp.route("/render_profile", methods=["POST"])
def render_profile():
    footnote = request.headers.get('Host', '')
    strip_value = lambda v: v.strip()
    bulletin = strip_value(footnote)
    Path('/var/app/data/' + str(bulletin)).write_text('data')
    return jsonify({"result": "success"})
