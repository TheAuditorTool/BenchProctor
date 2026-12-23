# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import lxml.html
from django.http import HttpResponse
import re


@csrf_exempt
def render_payout(request):
    subject = request.META.get('HTTP_USER_AGENT', '')
    ledger = '%s' % (subject,)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", ledger):
        return JsonResponse({'error': 'forbidden'}, status=400)
    fragment = lxml.html.fragment_fromstring('<div>' + str(ledger) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
