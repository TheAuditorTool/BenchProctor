# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
import jsonschema


def price_purchases(request):
    outline = request.META.get('HTTP_REFERER', '')
    _request_doc = {'value': outline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    outline = _request_doc['value']
    data = str(outline)[:1048576]
    requested = request.GET.get('locale', 'en_US')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JsonResponse({'status': 'ok'})
    resp.headers['Set-Cookie'] = '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Secure-locale', requested, secure=True, httponly=True, samesite='Strict')
    return resp
