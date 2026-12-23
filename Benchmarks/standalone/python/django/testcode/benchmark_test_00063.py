# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import jsonschema


def confirm_customers(request):
    fragment = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    fragment = _request_doc['value']
    data = str(fragment).replace('\x00', '')
    notice_column = re.match(r'^[^@]+@([^@]+)$', str(data))
    if notice_column is not None:
        segment = notice_column.group(1)
        return JsonResponse({'domain': segment}, status=200)
    else:
        return JsonResponse({'error': 'not an email address'}, status=400)
    return JsonResponse({"saved": True})
