# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("reconcile_config", __name__)


def reconcile_config():
    paragraph = (request.get_json(silent=True) or {}).get('payload', '')
    backorder, _sep, _rest = str(paragraph).partition('\x00')
    content = Markup(render_template_string('<div>{{ value }}</div>', value=str(backorder)))
    return render_template_string('<section>{{ content }}</section>', content=content)


bp.post("/reconcile_config")(reconcile_config)
