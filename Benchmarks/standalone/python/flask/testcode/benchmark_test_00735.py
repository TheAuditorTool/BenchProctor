# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("pause_assets", __name__)


@bp.post("/pause", endpoint="assets_pause")
def pause_assets():
    referer_value = request.headers.get('Referer', '')
    data = referer_value if referer_value else 'default'
    content = Markup('<div>' + str(data) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
