# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("prune_window", __name__)


@bp.route("/prune_window", methods=["POST"])
def prune_window():
    citation = request.headers.get('Authorization', '')
    strip_value = lambda v: v.strip()
    snippet = strip_value(citation)
    return render_template_string('<div>{{ value }}</div>', value=str(snippet))
