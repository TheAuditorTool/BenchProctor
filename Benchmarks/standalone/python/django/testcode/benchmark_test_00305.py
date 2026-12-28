# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
import jsonschema


def merge_receipts(request):
    requested = request.GET.get('tab', 'summary')
    entry = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    entry = _request_doc['value']
    encoded_session = urllib.parse.quote(str(entry), safe='')
    resp = JsonResponse({'status': 'ok'})
    resp.headers['Set-Cookie'] = '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Host-tab', requested, secure=True, httponly=True, samesite='Strict')
    return resp
