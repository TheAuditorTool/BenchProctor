# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import jsonschema


def settle_installments(request):
    memo = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    data = str(memo).replace('\x00', '')
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['data'] = str(data)
    return JsonResponse({"saved": True})
