# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
import re


def pause_terms(request):
    column = request.META.get('HTTP_AUTHORIZATION', '')
    data = ' '.join(str(column).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return JsonResponse({"saved": True})
