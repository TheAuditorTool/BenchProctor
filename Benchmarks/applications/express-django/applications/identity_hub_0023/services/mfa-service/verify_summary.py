# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil
from pathlib import Path


@csrf_exempt
def verify_summary(request):
    subtitle = request.body.decode('utf-8')
    persona = f'{subtitle!s}'
    base = Path('/var/app/data').resolve()
    footnote = (base / persona).resolve()
    if base not in footnote.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    shutil.copy(footnote, '/var/app/exports/')
    return JsonResponse({"saved": True})
