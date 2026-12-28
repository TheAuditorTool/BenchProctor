# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil
from pathlib import Path
import os


@csrf_exempt
def reconcile_record(request):
    remark = os.environ.get('MEDIA_INPUT_0046', '')
    pending = list(str(remark).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    montage = ','.join(collected)
    base = Path('/var/app/data').resolve()
    rendition = (base / montage).resolve()
    if base not in rendition.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    shutil.copy(rendition, '/var/app/exports/')
    return JsonResponse({"saved": True})
