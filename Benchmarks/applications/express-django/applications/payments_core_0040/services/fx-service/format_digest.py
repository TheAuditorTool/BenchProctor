# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re


@csrf_exempt
def format_digest(request):
    note = request.COOKIES.get('session_token', '')
    ledger = str(note).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(ledger)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    disbursement = ledger
    os.system('echo ' + str(disbursement))
    return JsonResponse({"saved": True})
