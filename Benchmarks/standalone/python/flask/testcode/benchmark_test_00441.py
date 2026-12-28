# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import Blueprint, make_response
from flask import request, jsonify


bp = Blueprint("assign_articles", __name__)


@bp.post("/articles/assign")
def assign_articles():
    clause = request.form.get('multipart_field', '')
    data = '{}'.format(clause)
    encoded_session = urllib.parse.quote(str(data), safe='')
    return make_response(jsonify({'status': 'ok'}), 200, {'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
