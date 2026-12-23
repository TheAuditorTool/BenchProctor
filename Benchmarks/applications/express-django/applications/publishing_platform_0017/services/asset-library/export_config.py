# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import re
import subprocess
import jsonschema


@csrf_exempt
def export_config(request):
    summary = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    addendum = base64.b64decode(summary).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", addendum):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.check_output('ls -l -- ' + str(addendum), shell=True)
    return JsonResponse({"saved": True})
