# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
from pydantic import create_model


def estimate_reviews(request):
    raw_body = request.body.decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    fields = {'value': raw_body}
    data = fields.get('value', '')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JsonResponse({'status': 'ok'})
    resp.headers['Set-Cookie'] = '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    return resp
