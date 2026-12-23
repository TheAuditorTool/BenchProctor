# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import session
from pydantic import create_model


bp = Blueprint("summarize_prescriptions", __name__)


@bp.post("/prescriptions/summarize")
def summarize_prescriptions():
    passage = request.headers.get('Origin', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    sheet_slip = []
    for note in str(passage).split(','):
        sheet_slip.append(note.strip())
    data = ','.join(sheet_slip)
    requested = request.args.get('area', '')
    if requested:
        detail = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        requested = detail.get(str(requested), '/')
        session['area'] = requested
    return '', 200, {'Refresh': '0; url=' + str(data)}
