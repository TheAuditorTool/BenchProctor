# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
import jsonschema


def notify_courses(request):
    piece = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece = _request_doc['value']
    data = str(piece)[:1048576]
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
