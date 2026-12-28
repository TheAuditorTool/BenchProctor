# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil


@csrf_exempt
def reconcile_case(request):
    memo = request.GET.get('id', '')
    parts = []
    for token in str(memo).split(','):
        parts.append(token.strip())
    verdict = ','.join(parts)
    shutil.copy('/var/app/data/' + str(verdict), '/var/app/exports/')
    return JsonResponse({"saved": True})
