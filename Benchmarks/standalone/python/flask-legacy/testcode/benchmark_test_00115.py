# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, make_response
from flask import request, jsonify
import urllib.parse
import jsonschema


bp = Blueprint("notify_rentals", __name__)


@bp.post("/notify", endpoint="rentals_notify")
def notify_rentals():
    snapshot = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': snapshot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snapshot = _request_doc['value']
    if snapshot:
        data = snapshot
    else:
        data = ''
    requested = request.args.get('tab', 'summary')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
    return resp
