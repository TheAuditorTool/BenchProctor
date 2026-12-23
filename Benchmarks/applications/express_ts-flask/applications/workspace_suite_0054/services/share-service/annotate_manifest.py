# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import bleach
from flask import Blueprint, request
from flask import render_template_string
from flask import session
from pydantic import create_model


bp = Blueprint("annotate_manifest", __name__)


@bp.post("/annotate_manifest")
def annotate_manifest():
    blurb = request.args.get('id', '')
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    wording, _sep, _rest = str(blurb).partition('\x00')
    wording = bleach.clean(wording)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    content = Markup('<div>' + str(wording) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
