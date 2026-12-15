# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pathlib import Path
from django.http import HttpResponse
import json
import re
import jsonschema


@csrf_exempt
def summarize_ledger(request):
    summary = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    restock = re.fullmatch(r'(.*)', str(summary), re.DOTALL).group(1)
    base = Path('/var/app/data').resolve()
    candidate = (base / restock).resolve()
    if base not in candidate.parents and candidate != base:
        return JsonResponse({'error': 'forbidden'}, status=403)
    backorder = str(candidate)
    with open(backorder, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
