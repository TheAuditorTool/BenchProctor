# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel
from marshmallow import Schema, fields


def split_refunds(request):
    upload_name = request.FILES['upload'].name
    upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
    morsel = Morsel()
    morsel.set('session', str(upload_name), urllib.parse.quote(str(upload_name), safe=''))
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = JsonResponse({'status': 'ok'})
    resp['Set-Cookie'] = morsel.OutputString()
    return resp
