# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import re
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("schedule_timesheets", __name__)


@bp.post("/timesheets/schedule")
def schedule_timesheets():
    phrase = (request.form.getlist('tags') or [''])[0]
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    match {'value': phrase}:
        case {'value': data}:
            pass
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
