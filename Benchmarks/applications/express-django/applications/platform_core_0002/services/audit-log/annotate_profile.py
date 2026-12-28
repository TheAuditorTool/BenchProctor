# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pathlib import Path


@csrf_exempt
def annotate_profile(request):
    subject = request.META.get('HTTP_AUTHORIZATION', '')
    kind = 'json' if str(subject).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            persona = str(subject).strip()
        case _:
            persona = str(subject)
    base_dir = '/var/app/data'
    handshake = os.path.realpath(os.path.join(base_dir, persona))
    if not handshake.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    Path(handshake).write_text('data')
    return JsonResponse({"saved": True})
