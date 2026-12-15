# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re


@csrf_exempt
def resolve_snapshot(request):
    blurb = request.META.get('HTTP_REFERER', '')
    restock = ' '.join(str(blurb).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(restock)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    backorder = restock
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(backorder))
    return JsonResponse({"saved": True})
