# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import Blueprint, make_response
from flask import request, jsonify
import jsonschema


bp = Blueprint("list_milestones", __name__)


@bp.post("/milestones/list")
def list_milestones():
    requested = request.args.get('theme', 'light')
    heading = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    encoded_session = urllib.parse.quote(str(heading), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/')
    return resp
