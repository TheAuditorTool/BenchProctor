# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import subprocess
import jsonschema


@csrf_exempt
def load_roster(request):
    headline = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    parts = []
    for token in str(headline).split(','):
        parts.append(token.strip())
    disbursement = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", disbursement):
        return JsonResponse({'error': 'forbidden'}, status=400)
    ledger = disbursement
    subprocess.run(['sh'], input='ls -l -- ' + str(ledger), text=True, capture_output=True)
    return JsonResponse({"saved": True})
