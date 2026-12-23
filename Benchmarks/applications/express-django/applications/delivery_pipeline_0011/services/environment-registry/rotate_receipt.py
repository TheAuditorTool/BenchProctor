# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from django.http import HttpResponse
import json
import jsonschema


@csrf_exempt
def rotate_receipt(request):
    passage = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    strip_value = lambda v: v.strip()
    phrase = strip_value(passage)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", phrase):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/app/data/' + str(phrase), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
