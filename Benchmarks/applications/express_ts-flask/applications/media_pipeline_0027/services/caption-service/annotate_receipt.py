# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
from markupsafe import Markup
import html
from flask import Blueprint, render_template_string


bp = Blueprint("annotate_receipt", __name__)


def annotate_receipt(path_param):
    subject = path_param
    montage = unquote(subject)
    montage = html.escape(montage)
    content = Markup('<div>' + str(montage) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


bp.add_url_rule("/annotate_receipt/<path:path_param>", view_func=annotate_receipt, methods=["POST"])
