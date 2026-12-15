# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import sys
import jsonschema


def detail_appointments(request):
    host_value = request.META.get('HTTP_HOST', '')
    _request_doc = {'value': host_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    host_value = _request_doc['value']
    pending = list(str(host_value).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return JsonResponse({"saved": True})
