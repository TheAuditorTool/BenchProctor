# SPDX-License-Identifier: Apache-2.0
import bleach
from flask import Blueprint, request
from flask import session


bp = Blueprint("build_window", __name__)


def build_window():
    tagline = request.headers.get('X-Custom-Header', '')
    byline = bytes.fromhex(tagline).decode('utf-8', 'ignore')
    byline = bleach.clean(byline)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    return '<div>' + str(byline) + '</div>'


bp.post("/build_window")(build_window)
