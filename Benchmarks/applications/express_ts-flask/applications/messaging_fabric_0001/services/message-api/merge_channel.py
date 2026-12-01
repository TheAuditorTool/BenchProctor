# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("merge_channel", __name__)


@bp.route("/merge_channel", methods=["POST"])
def merge_channel():
    footnote = request.cookies.get('session_token', '')
    bulletin = footnote if footnote else 'default'
    return render_template_string('<div>{{ value }}</div>', value=str(bulletin))
