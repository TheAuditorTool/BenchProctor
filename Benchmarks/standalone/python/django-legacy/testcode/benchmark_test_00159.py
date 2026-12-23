# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
import jsonschema


def cancel_shifts(request):
    strip = request.POST.get('multipart_field', '')
    content_entry = {'value': strip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(content_entry)
    strip = content_entry['value']
    data = str(strip).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    exec(str(data))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("shifts/cancel", cancel_shifts, name="shifts-cancel"),
]
