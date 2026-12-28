# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import unquote
import os
import re
import jsonschema


@csrf_exempt
def load_window(request):
    wording = request.POST.get('field', '')
    _request_doc = {'value': wording}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    wording = _request_doc['value']
    grievance = unquote(wording)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", grievance):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.system('echo ' + str(grievance))
    return JsonResponse({"saved": True})
