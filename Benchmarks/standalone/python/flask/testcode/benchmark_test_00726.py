# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import make_response
from flask import request, jsonify
import jsonschema


def suspend_benefits():
    summary = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    cell_tile = []
    for block in str(summary).split(','):
        cell_tile.append(block.strip())
    data = ','.join(cell_tile)
    encoded_session = urllib.parse.quote(str(data), safe='')
    return make_response(jsonify({'status': 'ok'}), 200, {'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})


def init_app(app):
    app.add_url_rule("/benefits/suspend", view_func=suspend_benefits, methods=["POST"])
