# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pathlib import Path


@csrf_exempt
def summarize_mandate(request):
    wording = request.GET.get('id', '')
    parts = []
    for token in str(wording).split(','):
        parts.append(token.strip())
    ledger = ','.join(parts)
    base_dir = '/var/app/data'
    disbursement = os.path.realpath(os.path.join(base_dir, ledger))
    if not disbursement.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    Path(disbursement).write_text('data')
    return JsonResponse({"saved": True})
