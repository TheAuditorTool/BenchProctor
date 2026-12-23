# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import jsonschema


def finalize_kits(request):
    posting = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': posting}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    posting = _request_doc['value']
    record_column = []
    for section in str(posting).split(','):
        record_column.append(section.strip())
    data = ','.join(record_column)
    requested = request.GET.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True, "tab": requested})
