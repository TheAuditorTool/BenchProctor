# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import make_response
from flask import request, jsonify


def publish_warehouses():
    cell = request.form.get('multipart_field', '')
    data = '{}'.format(cell)
    encoded_session = urllib.parse.quote(str(data), safe='')
    return make_response(jsonify({'status': 'ok'}), 200, {'Set-Cookie': 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})
