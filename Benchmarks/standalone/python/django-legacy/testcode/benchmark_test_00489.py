# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def restore_timesheets(request):
    content = request.POST.get('multipart_field', '')
    field_extent = {'value': content}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(field_extent)
    content = field_extent['value']
    data = str(content).replace('\x00', '')
    exec(str(data))
    return JsonResponse({"saved": True})
