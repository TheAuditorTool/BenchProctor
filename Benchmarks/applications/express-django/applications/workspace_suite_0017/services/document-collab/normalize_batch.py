# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import re
import subprocess
import jsonschema


@csrf_exempt
def normalize_batch(request):
    phrase = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    footnote = base64.b64decode(phrase).decode('utf-8', 'ignore')
    if not re.fullmatch("^(asc|desc|name|created)$", str(footnote)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(footnote), text=True, capture_output=True)
    return JsonResponse({"saved": True})
