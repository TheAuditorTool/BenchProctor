# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import jsonschema


@csrf_exempt
def audit_mandate(request):
    headline = request.POST.get('field', '')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    ledger = str(headline).replace('\x00', '')
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', ledger)
    return JsonResponse({"saved": True})
