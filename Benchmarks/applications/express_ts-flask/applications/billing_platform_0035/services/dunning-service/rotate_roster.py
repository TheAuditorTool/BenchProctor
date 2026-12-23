# SPDX-License-Identifier: Apache-2.0
import io
import bleach
from flask import Blueprint, request
from flask import session


bp = Blueprint("rotate_roster", __name__)


def rotate_roster():
    subject = request.headers.get('Accept', '')
    strip_value = lambda v: v.strip()
    arrears = strip_value(subject)
    arrears = bleach.clean(arrears)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(arrears) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}


bp.add_url_rule("/rotate_roster", view_func=rotate_roster, methods=["POST"])
