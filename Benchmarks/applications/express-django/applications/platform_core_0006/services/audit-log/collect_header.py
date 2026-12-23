# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import jsonschema


@csrf_exempt
def collect_header(request):
    transcript = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    entries = {'value': transcript}
    handshake = entries.get('value', '')
    allowed = {'config.json', 'index.html', 'readme.md'}
    if handshake not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    persona = '/var/app/data/' + handshake
    os.replace('/var/app/uploads/incoming.tmp', persona)
    return JsonResponse({"saved": True})
