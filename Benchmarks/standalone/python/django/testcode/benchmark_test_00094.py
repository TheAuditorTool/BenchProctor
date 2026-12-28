# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
import jsonschema


def review_programs(request):
    slot = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': slot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    slot = _request_doc['value']
    data = ','.join(map(str.strip, str(slot).split(',')))
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})
