# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import bleach
from flask import Blueprint, request
from flask import render_template_string
from flask import session


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("normalize_receipt", __name__)


@bp.post("/normalize_receipt")
def normalize_receipt():
    phrase = request.headers.get('X-Forwarded-For', '')
    reader = make_reader(phrase)
    remittance = reader()
    remittance = bleach.clean(remittance)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    content = Markup('<div>' + str(remittance) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
