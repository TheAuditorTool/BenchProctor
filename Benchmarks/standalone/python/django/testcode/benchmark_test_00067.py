# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel
from marshmallow import Schema, fields


def transfer_subscriptions(request):
    requested = request.GET.get('locale', 'en_US')
    row = request.FILES['upload'].name
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    if row:
        data = row
    else:
        data = ''
    sheet_block = Morsel()
    sheet_block.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    sheet_block['httponly'] = True
    sheet_block['samesite'] = 'Strict'
    sheet_block['path'] = '/'
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('locale', requested, secure=True, httponly=True, samesite='Strict')
    resp['Set-Cookie'] = sheet_block.OutputString()
    return resp
