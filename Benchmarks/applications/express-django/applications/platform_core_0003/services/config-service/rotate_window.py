# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def rotate_window(request):
    excerpt = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    parts = []
    for token in str(excerpt).split(','):
        parts.append(token.strip())
    persona = ','.join(parts)
    subprocess.run(['echo', persona], shell=False)
    return JsonResponse({"saved": True})
