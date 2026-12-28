# SPDX-License-Identifier: Apache-2.0
import bleach
from flask import Blueprint, request
from flask import session


bp = Blueprint("verify_ticket", __name__)


def verify_ticket():
    heading = request.headers.get('X-Custom-Header', '')
    parts = str(heading).split(',')
    grievance = ' '.join(parts)
    grievance = bleach.clean(grievance)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    return '<div>' + str(grievance) + '</div>'


bp.post("/verify_ticket")(verify_ticket)
