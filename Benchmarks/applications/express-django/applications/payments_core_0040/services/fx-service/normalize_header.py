# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import re


@csrf_exempt
def normalize_header(request):
    note = request.META.get('HTTP_AUTHORIZATION', '')
    ledger = bytes.fromhex(note).decode('utf-8', 'ignore')
    if not re.fullmatch("^(asc|desc|name|created)$", str(ledger)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    disbursement = ledger
    return HttpResponse(mark_safe('<div>' + str(disbursement) + '</div>'))
