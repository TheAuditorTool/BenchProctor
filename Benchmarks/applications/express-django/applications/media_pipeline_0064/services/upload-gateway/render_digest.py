# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pathlib import Path


@csrf_exempt
def render_digest(request):
    caption = request.META.get('HTTP_USER_AGENT', '')
    montage = f'{caption!s}'
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, montage))
    if not full_path.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    rendition = full_path
    Path(rendition).write_text('data')
    return JsonResponse({"saved": True})
