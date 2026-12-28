# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests


@csrf_exempt
def rotate_config(request):
    snippet = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    montage = [item for item in [snippet, None] if item is not None][0]
    requests.post(str(montage), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
