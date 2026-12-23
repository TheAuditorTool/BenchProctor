# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import functools
import jsonschema


def pause_rosters(request):
    requested = request.GET.get('locale', 'en_US')
    json_value = json.loads(request.body or b'{}').get('payload', '')
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    entry = functools.partial(''.join, [str(json_value)])
    data = entry()
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Host-locale', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('__Host-session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
