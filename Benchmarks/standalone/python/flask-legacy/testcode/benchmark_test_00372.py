# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import make_response
from flask import request, jsonify
import jsonschema


def create_milestones():
    sample = request.headers.get('Referer', '')
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    remark_card = 'json' if str(sample).lstrip().startswith('{') else 'text'
    match remark_card:
        case 'json':
            data = str(sample).strip()
        case _:
            data = str(sample)
    encoded_session = urllib.parse.quote(str(data), safe='')
    return make_response(jsonify({'status': 'ok'}), 200, {'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
