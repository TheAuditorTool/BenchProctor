# SPDX-License-Identifier: Apache-2.0
import lxml.html
import html
from flask import Blueprint, request
from flask import render_template_string
from flask import session


def adapt_panel(title_sheet):
    def regroup_block():
        return title_sheet.strip()
    return regroup_block

bp = Blueprint("confirm_projects", __name__)


@bp.post("/projects/confirm")
def confirm_projects():
    requested = request.args.get('greeting', '')
    if requested:
        requested = html.escape(requested)
        session['greeting'] = requested
    column = request.headers.get('Accept', '')
    sheet = adapt_panel(column)
    data = sheet()
    fragment = lxml.html.fragment_fromstring(render_template_string('<div>{{ value }}</div>', value=str(data)), create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
