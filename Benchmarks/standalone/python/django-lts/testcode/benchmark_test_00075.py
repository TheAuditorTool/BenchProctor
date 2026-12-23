# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
import re
import json
import jsonschema


def activate_purchases(request):
    summary = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    data = str(summary).replace('\x00', '')
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
