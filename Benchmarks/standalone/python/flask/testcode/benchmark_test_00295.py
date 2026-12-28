# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from http.cookies import Morsel
from flask import Blueprint, make_response
from flask import request, jsonify


def rework_row(detail):
    def combine_record():
        return detail.strip()
    return combine_record

bp = Blueprint("close_projects", __name__)


@bp.post("/projects/close")
def close_projects():
    requested = request.args.get('theme', 'light')
    sample_batch = request.headers.get('X-Forwarded-For', '')
    cell = rework_row(sample_batch)
    data = cell()
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['secure'] = True
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', morsel.OutputString())
    return resp
