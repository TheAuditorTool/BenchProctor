# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
import jsonschema


@csrf_exempt
def summarize_config(request):
    paragraph = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", paragraph):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(paragraph))
    return JsonResponse({"saved": True})
