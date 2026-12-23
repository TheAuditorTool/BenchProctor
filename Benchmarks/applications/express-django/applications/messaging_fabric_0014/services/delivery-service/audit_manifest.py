# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import jsonschema


@csrf_exempt
def audit_manifest(request):
    summary = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    allowed = {'config.json', 'index.html', 'readme.md'}
    if summary not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    notice = '/var/app/data/' + summary
    os.unlink(notice)
    return JsonResponse({"saved": True})
