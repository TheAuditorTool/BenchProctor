# SPDX-License-Identifier: Apache-2.0
from flask import make_response
from flask import request, jsonify
import urllib.parse


def close_purchases():
    multipart_value = request.form.get('multipart_field', '')
    data = '{}'.format(multipart_value)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers['Set-Cookie'] = '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    return resp
