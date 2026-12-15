# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import jsonschema


def resume_timesheets(request):
    multipart_value = request.POST.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    fields = {'value': multipart_value}
    data = fields.get('value', '')
    parsed = json.loads(data)
    return JsonResponse({'parsed': str(parsed)}, status=200)
