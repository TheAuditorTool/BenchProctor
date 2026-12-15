# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, request
from flask import render_template_string
from pydantic import create_model


bp = Blueprint("pause_assets", __name__)


@bp.post("/pause", endpoint="assets_pause")
def pause_assets():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    data = forwarded_host if forwarded_host else 'default'
    content = Markup('<div>' + str(data) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
