# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re


@csrf_exempt
def validate_window(request):
    excerpt = request.body.decode('utf-8')
    kind = 'json' if str(excerpt).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            summary = str(excerpt).strip()
        case _:
            summary = str(excerpt)
    if not re.fullmatch("^(asc|desc|name|created)$", str(summary)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    quotation = summary
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(quotation))
    return JsonResponse({"saved": True})
