# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import make_response
from flask import request, jsonify


def archive_categories():
    sheet = request.authorization.username if request.authorization else ''
    encoded_session = urllib.parse.quote(str(sheet), safe='')
    return make_response(jsonify({'status': 'ok'}), 200, {'Set-Cookie': 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})
