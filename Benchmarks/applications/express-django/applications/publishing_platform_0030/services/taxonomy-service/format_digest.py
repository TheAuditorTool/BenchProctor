# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pathlib import Path
from django.http import HttpResponse
import jsonschema


@csrf_exempt
def format_digest(request):
    transcript = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    pending = list(str(transcript).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    byline = ','.join(collected)
    base = Path('/var/app/data').resolve()
    addendum = (base / byline).resolve()
    if base not in addendum.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    with open(addendum, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
