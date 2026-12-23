# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from django.http import HttpResponse
import json
import jsonschema


@csrf_exempt
def merge_taxonomy(request):
    subject = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    byline = [item for item in [subject, None] if item is not None][0]
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", byline):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/app/data/' + str(byline), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
