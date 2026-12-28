# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, make_response
from flask import request, jsonify
import urllib.parse
import jsonschema


bp = Blueprint("notify_patients", __name__)


@bp.post("/patients/notify")
def notify_patients():
    memo = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    data = ' '.join(str(memo).split())
    requested = request.args.get('theme', 'light')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers['Set-Cookie'] = '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Secure-theme', requested, secure=True, httponly=True, samesite='Strict')
    return resp
