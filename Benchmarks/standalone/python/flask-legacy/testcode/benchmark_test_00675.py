# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import Blueprint, make_response
from flask import jsonify
from pydantic import create_model


bp = Blueprint("notify_customers", __name__)


@bp.post("/customers/notify/<path:path_param>")
def notify_customers(path_param):
    path_value = path_param
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    data = ' '.join(str(path_value).split())
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers.add('Set-Cookie', 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/')
    return resp
