# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
import jsonschema


def suspend_grants(request):
    topic = request.GET.get('id', '')
    _request_doc = {'value': topic}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    topic = _request_doc['value']
    data = bytes.fromhex(topic).decode('utf-8', 'ignore')
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
