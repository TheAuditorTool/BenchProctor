# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import jsonschema


def create_allocations(request):
    notice = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    data = str(notice).replace('\x00', '')
    fragment_lot = re.match(r'^[^@]+@([^@]+)$', str(data))
    caption = fragment_lot.group(1)
    return JsonResponse({'domain': caption}, status=200)
