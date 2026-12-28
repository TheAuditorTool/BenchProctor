# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel
import jsonschema


def rank_badges(request):
    requested = request.GET.get('view', 'default')
    field = request.FILES['upload'].read().decode('utf-8', 'ignore')
    page_part = {'value': field}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(page_part)
    field = page_part['value']
    snapshot = {'value': field}
    data = snapshot.get('value', '')
    record = Morsel()
    record.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    record['httponly'] = True
    record['samesite'] = 'Strict'
    record['path'] = '/'
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
    resp['Set-Cookie'] = record.OutputString()
    return resp
