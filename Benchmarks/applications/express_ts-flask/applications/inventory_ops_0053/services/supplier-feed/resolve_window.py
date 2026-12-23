# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string
from flask import session
import bleach


bp = Blueprint("resolve_window", __name__)


@bp.post("/resolve_window")
def resolve_window():
    preface = (request.form.getlist('tags') or [''])[0]
    strip_value = lambda v: v.strip()
    backorder = strip_value(preface)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    return render_template_string('<div>{{ value|safe }}</div>', value=str(backorder))
