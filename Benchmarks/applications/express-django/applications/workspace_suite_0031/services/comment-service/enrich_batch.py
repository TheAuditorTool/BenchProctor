# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil
import os
import json
from pydantic import create_model


@csrf_exempt
def enrich_batch(request):
    caption = request.META.get('HTTP_REFERER', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    try:
        synopsis = json.loads(caption).get('value', caption)
    except (json.JSONDecodeError, AttributeError):
        synopsis = caption
    base_dir = '/var/app/data'
    snippet = os.path.realpath(os.path.join(base_dir, synopsis))
    if not snippet.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    shutil.copy(snippet, '/var/app/exports/')
    return JsonResponse({"saved": True})
