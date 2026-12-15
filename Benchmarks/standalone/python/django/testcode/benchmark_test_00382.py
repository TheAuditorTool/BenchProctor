# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
import re
from dataclasses import dataclass
import jsonschema


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def extend_portfolios(request):
    raw_body = request.body.decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    form = FormData(payload=raw_body)
    data = form.payload
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    print('user action: ' + str(processed), file=sys.stderr)
    return JsonResponse({"saved": True})
