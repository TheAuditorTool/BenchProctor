# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from http.cookies import Morsel
from flask import Blueprint, make_response
from flask import request, jsonify


bp = Blueprint("review_inspections", __name__)


@bp.post("/review", endpoint="inspections_review")
def review_inspections():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    data = ' '.join(str(tag_header).split())
    morsel = Morsel()
    morsel.set('__Host-session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['secure'] = True
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers.add('Set-Cookie', morsel.OutputString())
    return resp
