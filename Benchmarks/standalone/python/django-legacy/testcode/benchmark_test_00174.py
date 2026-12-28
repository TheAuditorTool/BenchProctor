# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel
import re
import jsonschema


class SubmitPromotions(View):
    def post(self, request):
        requested = request.GET.get('view', 'default')
        listing = request.META.get('HTTP_REFERER', '')
        _request_doc = {'value': listing}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        listing = _request_doc['value']
        data = re.fullmatch(r'(.*)', str(listing), re.DOTALL).group(1)
        morsel = Morsel()
        morsel.set('__Secure-session', str(data), urllib.parse.quote(str(data), safe=''))
        morsel['secure'] = True
        morsel['httponly'] = True
        morsel['samesite'] = 'Strict'
        morsel['path'] = '/'
        resp = JsonResponse({'status': 'ok'})
        resp.set_cookie('__Host-view', requested, secure=True, httponly=True, samesite='Strict')
        resp['Set-Cookie'] = morsel.OutputString()
        return resp
