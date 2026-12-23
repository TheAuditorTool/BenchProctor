# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, render_template_string


bp = Blueprint("render_index", __name__)


def render_index(path_param):
    caption = path_param
    synopsis = '%s' % (caption,)
    content = Markup('<div>' + str(synopsis) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


bp.add_url_rule("/render_index/<path:path_param>", view_func=render_index, methods=["POST"])
