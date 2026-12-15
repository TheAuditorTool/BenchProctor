# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import html
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("merge_metric", __name__)


@bp.route("/merge_metric", methods=["POST"])
def merge_metric():
    notice = request.get_data(as_text=True)
    if notice:
        gauge = notice
    else:
        gauge = ''
    cohort = html.escape(gauge)
    content = Markup('<div>' + str(cohort) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
