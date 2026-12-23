# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import subprocess
import jsonschema


@csrf_exempt
def summarize_index(request):
    note = request.META.get('HTTP_X_FORWARDED_HOST', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    def normalize(value):
        return value.strip()
    byline = normalize(note)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", byline):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.check_output('ls -l -- ' + str(byline), shell=True)
    return JsonResponse({"saved": True})
