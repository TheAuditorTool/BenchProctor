# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel
import jsonschema


def price_allocations(request):
    field_value = request.POST.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data, _sep, _rest = str(field_value).partition('\x00')
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = JsonResponse({'status': 'ok'})
    resp['Set-Cookie'] = morsel.OutputString()
    return resp
