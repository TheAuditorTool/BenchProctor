# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import bleach
from flask import Blueprint, request
from flask import render_template_string
from flask import session


bp = Blueprint("archive_receipt", __name__)


def archive_receipt():
    tagline = request.headers.get('Referer', '')
    inquiry = str(tagline).replace('\x00', '')
    grievance = bleach.clean(inquiry)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    content = Markup('<div>' + str(grievance) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


bp.add_url_rule("/archive_receipt", view_func=archive_receipt, methods=["POST"])
