# SPDX-License-Identifier: Apache-2.0
from flask import Response
import re
import jsonschema
from flask import request, jsonify
from flask import session
from pydantic import create_model


def cancel_deposits():
    requested = request.args.get('limit', '')
    if requested:
        try:
            jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
        except jsonschema.ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        session['limit'] = requested
    paragraph = request.cookies.get('session_token', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    data = str(paragraph).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
