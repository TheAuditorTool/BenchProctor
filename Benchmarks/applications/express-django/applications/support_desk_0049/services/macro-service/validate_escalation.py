# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import re
import jsonschema


@csrf_exempt
def validate_escalation(request):
    passage = request.META.get('HTTP_X_FORWARDED_HOST', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(passage)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.Popen('echo ' + str(passage), shell=True).wait()
    return JsonResponse({"saved": True})
