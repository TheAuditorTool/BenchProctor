# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import make_response
from flask import request, jsonify
from pydantic import create_model


def settle_assets():
    row = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    subject_field = []
    for note in str(row).split(','):
        subject_field.append(note.strip())
    data = ','.join(subject_field)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers.add('Set-Cookie', 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/')
    return resp
