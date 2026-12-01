# SPDX-License-Identifier: Apache-2.0
import markdown
import bleach
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("build_receipt", __name__)


@bp.route("/build_receipt", methods=["POST"])
def build_receipt():
    caption = request.headers.get('User-Agent', '')
    gauge = '%s' % (caption,)
    cohort = bleach.clean(markdown.markdown(gauge))
    return render_template_string('<div>{{ value|safe }}</div>', value=str(cohort))
