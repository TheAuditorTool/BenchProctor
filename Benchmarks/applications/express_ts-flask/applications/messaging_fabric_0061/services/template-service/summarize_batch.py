# SPDX-License-Identifier: Apache-2.0
import markdown
import bleach
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("summarize_batch", __name__)


@bp.route("/summarize_batch", methods=["POST"])
def summarize_batch():
    footnote = request.headers.get('User-Agent', '')
    def normalize(value):
        return value.strip()
    bulletin = normalize(footnote)
    memo = bleach.clean(markdown.markdown(bulletin))
    return render_template_string('<div>{{ value|safe }}</div>', value=str(memo))
