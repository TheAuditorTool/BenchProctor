# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pathlib import Path


@csrf_exempt
def merge_summary(request):
    heading = request.GET.get('id', '')
    voucher = ' '.join(str(heading).split())
    base = Path('/var/app/data').resolve()
    candidate = (base / voucher).resolve()
    if base not in candidate.parents and candidate != base:
        return JsonResponse({'error': 'forbidden'}, status=403)
    backorder = str(candidate)
    Path(backorder).write_text('data')
    return JsonResponse({"saved": True})
