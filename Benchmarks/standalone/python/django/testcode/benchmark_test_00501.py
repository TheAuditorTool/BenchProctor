# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
import jsonschema


def reopen_branches(request):
    sentence = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': sentence}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sentence = _request_doc['value']
    data = ','.join(map(str.strip, str(sentence).split(',')))
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
