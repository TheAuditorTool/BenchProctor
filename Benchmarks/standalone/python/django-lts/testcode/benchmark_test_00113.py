# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
from marshmallow import Schema, fields


def assign_devices(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
    def normalize(value):
        return value.strip()
    data = normalize(cookie_value)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JsonResponse({'status': 'ok'})
    resp.headers['Set-Cookie'] = '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    return resp
