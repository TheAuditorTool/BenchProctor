# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
import re


def pin_receipts(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    data = str(nested_value)[:1048576]
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (processed,))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("receipts/pin", pin_receipts, name="receipts-pin"),
]
