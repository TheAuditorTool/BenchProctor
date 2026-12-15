# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import lxml.html
from django.http import HttpResponse
import re


@csrf_exempt
def fetch_batch(request):
    heading = request.META.get('HTTP_REFERER', '')
    ledger = heading if heading else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(ledger)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    disbursement = ledger
    fragment = lxml.html.fragment_fromstring('<div>' + str(disbursement) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
