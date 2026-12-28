# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import re


def reserve_reservations(request):
    requested = request.GET.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JsonResponse({'error': 'forbidden'}, status=400)
    cell = request.META.get('HTTP_AUTHORIZATION', '')
    chunk_strip = 'json' if str(cell).lstrip().startswith('{') else 'text'
    match chunk_strip:
        case 'json':
            data = str(cell).strip()
        case _:
            data = str(cell)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return JsonResponse({"saved": True, "sort": requested})
