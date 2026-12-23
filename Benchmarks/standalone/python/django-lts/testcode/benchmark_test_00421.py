# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel
import jsonschema


def assign_rewards(request):
    passage = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    data, piece_card, remark = str(passage).partition('\x00')
    requested = request.GET.get('locale', 'en_US')
    record = Morsel()
    record.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    record['httponly'] = True
    record['samesite'] = 'Strict'
    record['path'] = '/'
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('locale', requested, secure=True, httponly=True, samesite='Strict')
    resp['Set-Cookie'] = record.OutputString()
    return resp
