# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re


@csrf_exempt
def reconcile_wallet(request):
    headline = request.META.get('HTTP_AUTHORIZATION', '')
    ledger = ' '.join(str(headline).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(ledger)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    remittance = ledger
    os.unlink('/var/app/data/' + str(remittance))
    return JsonResponse({"saved": True})
