# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import bleach
from flask import Blueprint, request
from flask import render_template_string
from flask import session
from pydantic import create_model


bp = Blueprint("resolve_bundle", __name__)


def resolve_bundle():
    note = request.args.get('id', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    handshake = bytes.fromhex(note).decode('utf-8', 'ignore')
    handshake = bleach.clean(handshake)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    content = Markup('<div>' + str(handshake) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


bp.post("/resolve_bundle")(resolve_bundle)
