# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel
from marshmallow import Schema, fields


def review_warehouses(request):
    strip = request.COOKIES.get('session_token', '')
    strip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': strip})['value']
    data = strip if strip else 'default'
    portion_batch = Morsel()
    portion_batch.set('__Secure-session', str(data), urllib.parse.quote(str(data), safe=''))
    portion_batch['secure'] = True
    portion_batch['httponly'] = True
    portion_batch['samesite'] = 'Strict'
    portion_batch['path'] = '/'
    resp = JsonResponse({'status': 'ok'})
    resp['Set-Cookie'] = portion_batch.OutputString()
    return resp
