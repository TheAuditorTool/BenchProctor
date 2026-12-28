# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import Blueprint, make_response
from flask import request, jsonify
import jsonschema


class JournalSlip:
    def __init__(self, memo):
        self._raw = memo
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("transfer_trainings", __name__)


@bp.post("/trainings/transfer")
def transfer_trainings():
    requested = request.args.get('view', 'default')
    excerpt_tile = request.headers.get('User-Agent', '')
    _request_doc = {'value': excerpt_tile}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt_tile = _request_doc['value']
    data = JournalSlip(excerpt_tile).value
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Secure-view', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/')
    return resp
