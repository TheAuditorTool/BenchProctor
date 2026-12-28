# SPDX-License-Identifier: Apache-2.0
import lxml.html
import html
from flask import Blueprint, request


bp = Blueprint("format_roster", __name__)


@bp.route("/format_roster", methods=["POST"])
def format_roster():
    wording = request.headers.get('Accept', '')
    remittance = wording if wording else 'default'
    remittance = html.escape(remittance)
    fragment = lxml.html.fragment_fromstring('<div>' + str(remittance) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
