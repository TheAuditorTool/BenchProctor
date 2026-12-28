# SPDX-License-Identifier: Apache-2.0
from flask import Response
import re
from flask import request, jsonify
from pydantic import create_model


def pause_agreements():
    cell = (request.form.getlist('tags') or [''])[0]
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    match {'value': cell}:
        case {'value': data}:
            pass
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
