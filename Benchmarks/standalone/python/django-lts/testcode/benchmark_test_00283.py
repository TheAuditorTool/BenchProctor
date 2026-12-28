# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import json
import jsonschema


def settle_benefits(request):
    title = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    _request_doc = {'value': title}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    title = _request_doc['value']
    data = '%s' % (title,)
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['data'] = str(data)
    return JsonResponse({"saved": True})
