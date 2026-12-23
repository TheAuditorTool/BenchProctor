# SPDX-License-Identifier: Apache-2.0
import lxml.html
import html
from flask import Blueprint, request
from flask import session


def derive_panel(paragraph):
    def assemble_piece():
        return paragraph.strip()
    return assemble_piece

bp = Blueprint("restore_lots", __name__)


@bp.post("/lots/restore")
def restore_lots():
    requested = request.args.get('greeting', '')
    if requested:
        requested = html.escape(requested)
        session['greeting'] = requested
    cell_leaf = request.headers.get('Accept', '')
    listing = derive_panel(cell_leaf)
    data = listing()
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
