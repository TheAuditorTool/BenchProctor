# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pathlib import Path


@csrf_exempt
def normalize_mapping(request):
    subtitle = request.META.get('HTTP_X_FORWARDED_FOR', '')
    if subtitle:
        handshake = subtitle
    else:
        handshake = ''
    base = Path('/var/app/data').resolve()
    candidate = (base / handshake).resolve()
    if base not in candidate.parents and candidate != base:
        return JsonResponse({'error': 'forbidden'}, status=403)
    notice = str(candidate)
    os.unlink(notice)
    return JsonResponse({"saved": True})
