# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pathlib import Path
import os


@csrf_exempt
def merge_ledger(request):
    heading = os.environ.get('INTEGRATIONS_INPUT_0034', '')
    handshake = str(heading).replace('\x00', '')
    base = Path('/var/app/data').resolve()
    candidate = (base / handshake).resolve()
    if base not in candidate.parents and candidate != base:
        return JsonResponse({'error': 'forbidden'}, status=403)
    caption = str(candidate)
    Path(caption).write_text('data')
    return JsonResponse({"saved": True})
