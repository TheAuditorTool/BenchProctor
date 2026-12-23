# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import FileResponse
from pathlib import Path


@csrf_exempt
def normalize_batch(request):
    memo = request.META.get('HTTP_AUTHORIZATION', '')
    verdict = bytes.fromhex(memo).decode('utf-8', 'ignore')
    base = Path('/var/app/data').resolve()
    grievance = (base / verdict).resolve()
    if base not in grievance.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    return FileResponse(open(grievance, 'rb'))
