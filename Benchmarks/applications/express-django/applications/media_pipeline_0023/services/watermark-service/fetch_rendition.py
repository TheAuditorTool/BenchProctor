# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os


@csrf_exempt
def fetch_rendition(request):
    quotation = request.COOKIES.get('session_token', '')
    pending = list(str(quotation).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    montage = ','.join(collected)
    os.unlink('/var/app/data/' + str(montage))
    return JsonResponse({"saved": True})
