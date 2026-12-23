# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import jsonschema
from flask import request, jsonify
from flask import session
from pydantic import create_model


bp = Blueprint("unlock_workorders", __name__)


@bp.post("/unlock", endpoint="workorders_unlock")
def unlock_workorders():
    requested = request.args.get('limit', '')
    if requested:
        try:
            jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
        except jsonschema.ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        session['limit'] = requested
    segment = request.cookies.get('session_token', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    data = str(segment).replace('\x00', '')
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
