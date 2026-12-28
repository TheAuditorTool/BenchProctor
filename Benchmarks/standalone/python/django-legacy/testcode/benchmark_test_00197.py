# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import re


def pause_workorders(request):
    field = request.META.get('HTTP_ACCEPT', '')
    match {'value': field}:
        case {'value': data}:
            pass
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return JsonResponse({"saved": True})
