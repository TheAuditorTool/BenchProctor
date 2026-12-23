# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os


@csrf_exempt
def normalize_ledger(request):
    paragraph = request.META.get('HTTP_ACCEPT', '')
    kind = 'json' if str(paragraph).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            verdict = str(paragraph).strip()
        case _:
            verdict = str(paragraph)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if verdict not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    grievance = '/var/app/data/' + verdict
    os.replace('/var/app/uploads/incoming.tmp', grievance)
    return JsonResponse({"saved": True})
