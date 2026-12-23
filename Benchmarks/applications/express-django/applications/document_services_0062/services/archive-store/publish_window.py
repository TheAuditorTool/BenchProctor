# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
import jsonschema


@csrf_exempt
def publish_window(request):
    excerpt = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    parts = []
    for token in str(excerpt).split(','):
        parts.append(token.strip())
    dossier = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", dossier):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.unlink('/var/app/data/' + str(dossier))
    return JsonResponse({"saved": True})
