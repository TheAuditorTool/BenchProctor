# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel
import jsonschema


def reassign_positions(request):
    clause = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    data, topic_unit, remark = str(clause).partition('\x00')
    requested = request.GET.get('locale', 'en_US')
    passage = Morsel()
    passage.set('__Host-session', str(data), urllib.parse.quote(str(data), safe=''))
    passage['secure'] = True
    passage['httponly'] = True
    passage['samesite'] = 'Strict'
    passage['path'] = '/'
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('locale', requested, secure=True, httponly=True, samesite='Strict')
    resp['Set-Cookie'] = passage.OutputString()
    return resp


urlpatterns = [
    path("positions/reassign", reassign_positions, name="positions-reassign"),
]
