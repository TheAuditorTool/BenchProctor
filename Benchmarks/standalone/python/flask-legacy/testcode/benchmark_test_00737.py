# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import Blueprint, make_response
from flask import request, jsonify


bp = Blueprint("list_appointments", __name__)


@bp.post("/list", endpoint="appointments_list")
def list_appointments():
    content = request.authorization.username if request.authorization else ''
    encoded_session = urllib.parse.quote(str(content), safe='')
    return make_response(jsonify({'status': 'ok'}), 200, {'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
