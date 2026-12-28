# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("merge_article", __name__)


def merge_article():
    synopsis = request.get_data(as_text=True)
    parts = str(synopsis).split(',')
    byline = ' '.join(parts)
    content = Markup('<div>' + str(byline) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


bp.add_url_rule("/merge_article", view_func=merge_article, methods=["POST"])
