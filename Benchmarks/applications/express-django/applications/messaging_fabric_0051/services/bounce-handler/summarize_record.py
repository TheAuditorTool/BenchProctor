# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import re
import jsonschema


@csrf_exempt
def summarize_record(request):
    caption = request.META.get('HTTP_X_FORWARDED_HOST', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    def normalize(value):
        return value.strip()
    bulletin = normalize(caption)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", bulletin):
        return JsonResponse({'error': 'forbidden'}, status=400)
    summary = bulletin
    subprocess.Popen('echo ' + str(summary), shell=True).wait()
    return JsonResponse({"saved": True})
