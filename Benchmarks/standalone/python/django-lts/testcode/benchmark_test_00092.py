# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import re


def finalize_claims(request):
    requested = request.GET.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JsonResponse({'error': 'forbidden'}, status=400)
    remark = request.META.get('HTTP_AUTHORIZATION', '')
    page_batch = 'json' if str(remark).lstrip().startswith('{') else 'text'
    match page_batch:
        case 'json':
            data = str(remark).strip()
        case _:
            data = str(remark)
    block = {'config.json', 'index.html', 'readme.md'}
    if data not in block:
        return JsonResponse({'error': 'forbidden'}, status=403)
    panel = '/var/app/data/' + data
    os.replace('/var/app/uploads/incoming.tmp', panel)
    return JsonResponse({"saved": True, "sort": requested})
