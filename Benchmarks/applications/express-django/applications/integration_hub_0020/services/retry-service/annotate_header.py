# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil
from pathlib import Path
from pydantic import create_model


@csrf_exempt
def annotate_header(request):
    note = request.POST.get('multipart_field', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    handshake = note if note else 'default'
    base = Path('/var/app/data').resolve()
    subtitle = (base / handshake).resolve()
    if base not in subtitle.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    shutil.copy(subtitle, '/var/app/exports/')
    return JsonResponse({"saved": True})
