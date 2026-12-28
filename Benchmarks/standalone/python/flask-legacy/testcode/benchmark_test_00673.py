# SPDX-License-Identifier: Apache-2.0
import lxml.html
from flask import Blueprint, request
from flask import render_template_string
from flask import session
from marshmallow import Schema, fields


bp = Blueprint("submit_refunds", __name__)


@bp.post("/refunds/submit")
def submit_refunds():
    requested = request.args.get('signature', '')
    if requested:
        requested = render_template_string('<p>{{ value }}</p>', value=requested)
        session['signature'] = requested
    sample = request.cookies.get('session_token', '')
    sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
    data = bytes.fromhex(sample).decode('utf-8', 'ignore')
    record_lot = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return lxml.html.tostring(record_lot, encoding='unicode'), 200, {'Content-Type': 'text/html'}
