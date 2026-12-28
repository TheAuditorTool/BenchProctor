# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, render_template_string


bp = Blueprint("format_record", __name__)


@bp.post("/format_record/<path:path_param>")
def format_record(path_param):
    phrase = path_param
    remittance = phrase if phrase else 'default'
    content = Markup('<div>' + str(remittance) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
