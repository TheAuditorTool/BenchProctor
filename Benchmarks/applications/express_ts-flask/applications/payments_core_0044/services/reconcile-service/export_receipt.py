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

bp = Blueprint("export_receipt", __name__)


@bp.post("/export_receipt")
def export_receipt():
    heading = request.headers.get('Referer', '')
    reader = make_reader(heading)
    ledger = reader()
    disbursement = bleach.clean(ledger)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    content = Markup('<div>' + str(disbursement) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
