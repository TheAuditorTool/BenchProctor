# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
import jsonschema


@csrf_exempt
def reconcile_profile(request):
    phrase = request.POST.get('field', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", phrase):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.system('echo ' + str(phrase))
    return JsonResponse({"saved": True})
