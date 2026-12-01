# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pathlib import Path


@csrf_exempt
def validate_config(request):
    paragraph = request.META.get('HTTP_ORIGIN', '')
    base = Path('/var/app/data').resolve()
    candidate = (base / paragraph).resolve()
    if base not in candidate.parents and candidate != base:
        return JsonResponse({'error': 'forbidden'}, status=403)
    remittance = str(candidate)
    Path(remittance).write_text('data')
    return JsonResponse({"saved": True})
