# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import json
import jsonschema


def hold_milestones(request):
    title = request.META.get('HTTP_USER_AGENT', '')
    _request_doc = {'value': title}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    title = _request_doc['value']
    try:
        data = json.loads(title).get('value', title)
    except (json.JSONDecodeError, AttributeError):
        data = title
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True})
