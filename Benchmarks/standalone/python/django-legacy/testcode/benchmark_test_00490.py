# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel
import re
import jsonschema


def hold_departments(request):
    requested = request.GET.get('view', 'default')
    piece = request.META.get('HTTP_REFERER', '')
    _request_doc = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(piece), re.DOTALL).group(1)
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Host-view', requested, secure=True, httponly=True, samesite='Strict')
    resp['Set-Cookie'] = morsel.OutputString()
    return resp


urlpatterns = [
    path("departments/hold", hold_departments, name="departments-hold"),
]
