# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import jsonschema
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db


bp = Blueprint("reopen_terms", __name__)


@bp.post("/terms/reopen")
def reopen_terms():
    phrase = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    part_lot = {'value': '', 'mode': 'plain'} | {'value': phrase}
    data = part_lot['value']
    requested = request.args.get('greeting', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('greeting=' + str(requested),))
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
