# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
import jsonschema


@csrf_exempt
def resolve_profile(request):
    memo = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    def normalize(value):
        return value.strip()
    rendition = normalize(memo)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", rendition):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.popen('ls -l -- ' + str(rendition)).read()
    return JsonResponse({"saved": True})
